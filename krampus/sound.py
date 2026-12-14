# Синтез фона и эффектов (все звуки созданы кодом — общественное достояние, CC0).
# python3 sound.py timing.json bed.wav sfx.wav
import json, sys, re, wave
import numpy as np
SR = 48000
T = json.load(open(sys.argv[1], encoding='utf8'))
dur = T['end']; N = int(dur * SR); t = np.arange(N) / SR
rng = np.random.default_rng(7)

def lp(x, a):  # однополюсный фильтр низких частот
    y = np.empty_like(x); acc = 0.0
    for i in range(len(x)):
        acc += a * (x[i] - acc); y[i] = acc
    return y
def lp_fast(x, k):  # скользящее среднее (быстрый НЧ)
    c = np.cumsum(np.concatenate([[0], x])); return (c[k:] - c[:-k]) / k
def pad(x, n): return np.pad(x, (0, max(0, n - len(x))))[:n]

# ---- фон: низкий гул + «горячий ветер» ----
drone = (0.5*np.sin(2*np.pi*55*t) + 0.35*np.sin(2*np.pi*55.4*t) + 0.25*np.sin(2*np.pi*82.4*t + 0.3*np.sin(2*np.pi*0.07*t))
         + 0.12*np.sin(2*np.pi*110.3*t))
drone *= 0.6 + 0.4*np.sin(2*np.pi*0.05*t)**2
noise = rng.standard_normal(N)
wind = pad(lp_fast(lp_fast(noise, 40), 40), N)
wind *= 0.5 + 0.5*(0.5 + 0.5*np.sin(2*np.pi*0.11*t + 1.3*np.sin(2*np.pi*0.031*t)))
wind /= np.abs(wind).max()
bed = 0.55*drone/np.abs(drone).max() + 0.6*wind
# тревожный высокий тон к финалу (с чемодана)
s15 = T['lines'][8]['s']
rise = np.clip((t - s15) / 8, 0, 1)
bed += 0.12*rise*np.sin(2*np.pi*220*t)*(0.5+0.5*np.sin(2*np.pi*3*t))
fade = np.minimum(1, t/1.5) * np.minimum(1, (dur - t)/0.5)
bed *= fade; bed /= np.abs(bed).max()
q_ = int((T['lines'][13]['e'] + .3)*SR); bed[q_:q_+int(.6*SR)] = 0

# ---- эффекты ----
sfx = np.zeros(N)
def add(x, at, g=1.0):
    i = int(at*SR); j = min(N, i+len(x))
    if i < N and j > i: sfx[i:j] += g*x[:j-i]
def env(n, a=0.002, d=0.1):
    tt = np.arange(n)/SR; return np.minimum(1, tt/a)*np.exp(-tt/d)
def step():
    n = int(.18*SR); x = pad(lp_fast(rng.standard_normal(n+20), 20), n)
    return x*env(n, .004, .04) * 3
def crack():
    n = int(.35*SR); x = rng.standard_normal(n)*env(n, .0005, .03)
    for k in range(3): x += np.roll(rng.standard_normal(n)*env(n, .0005, .015), int((.05+.06*k)*SR))*.7
    return x
def gust(L=3.0):
    n = int(L*SR); x = pad(lp_fast(lp_fast(rng.standard_normal(n+80), 40), 40), n)
    e = np.sin(np.pi*np.arange(n)/n)**2; return x/np.abs(x).max()*e
def click():
    n = int(.08*SR); tt = np.arange(n)/SR; return (np.sin(2*np.pi*2200*tt)+.5*rng.standard_normal(n))*env(n, .0003, .008)
def creak(L=0.9):
    n = int(L*SR); tt = np.arange(n)/SR; f = 180 + 60*np.sin(2*np.pi*1.3*tt)
    ph = np.cumsum(2*np.pi*f/SR); saw = (ph/(2*np.pi)) % 1 * 2 - 1
    pulses = (np.sin(2*np.pi*35*tt) > .6).astype(float)
    return pad(lp_fast(saw*pulses, 6), n) * np.sin(np.pi*tt/L)
def boom():
    n = int(2.5*SR); tt = np.arange(n)/SR
    return (np.sin(2*np.pi*(45-15*tt)*tt) + .4*pad(lp_fast(rng.standard_normal(n+200), 200), n)*8) * env(n, .01, .7)
def splash():
    n = int(.6*SR); return pad(lp_fast(rng.standard_normal(n+5), 5), n)*env(n, .01, .15)*.6

def wt(li, prefix):
    for w in T['words']:
        if w['line'] == li and re.sub(r'[^а-яё]', '', w['w'].lower()).startswith(prefix): return w['s']
    return T['lines'][li]['s']
L = T['lines']; end = lambda i: L[i+1]['s'] if i+1 < len(L) else T['end']
def beep():
    n = int(.12*SR); tt = np.arange(n)/SR; return np.sin(2*np.pi*1800*tt)*env(n, .002, .05)
def heart():
    x = np.zeros(int(.8*SR)); b = boom()[:int(.25*SR)]*env(int(.25*SR), .005, .06)
    x[:len(b)] += b; x[int(.22*SR):int(.22*SR)+len(b)] += .7*b; return x
def crackle(L_):  # треск костра
    n = int(L_*SR); x = np.zeros(n)
    for _ in range(int(L_*14)):
        i = rng.integers(0, n-2000); c = click()*rng.uniform(.2, .8); x[i:i+len(c)] += c[:n-i]
    return x + .15*pad(lp_fast(rng.standard_normal(n+30), 30), n)*6
def whistle(L_=1.2):  # свист падения
    n = int(L_*SR); tt = np.arange(n)/SR; f = 2600 - 1900*tt/L_
    return np.sin(np.cumsum(2*np.pi*f/SR))*np.minimum(1, tt/.3)*.5
def geiger(L_, rate):  # треск дозиметра
    n = int(L_*SR); x = np.zeros(n); t0 = 0.0
    while True:
        t0 += rng.exponential(1/rate(t0/L_))
        i = int(t0*SR)
        if i >= n-400: break
        x[i:i+400] += rng.standard_normal(400)*env(400, .0001, .0008)
    return x
def clank():
    n = int(.9*SR); tt = np.arange(n)/SR
    return (sum(np.sin(2*np.pi*f*tt) for f in (310, 742, 1180))*env(n, .001, .18) + boom()[:n]*.5)
def sleigh_bell(vol=1.0):                       # колокольчик: неровные обертоны + звон
    n = int(.9*SR); tt = np.arange(n)/SR
    return sum(a*np.sin(2*np.pi*f*tt)*np.exp(-tt*d) for f, a, d in ((1870, 1, 4), (2730, .6, 6), (4120, .35, 9), (5210, .2, 12)))*vol*.3
def bells(L_, dens=6, vol=1.0):
    n = int(L_*SR); x = np.zeros(n + int(SR)); tc = 0.0
    while tc < L_:
        b = sleigh_bell(vol*(.6 + .4*rng.random())); i = int(tc*SR); x[i:i+len(b)] += b; tc += rng.exponential(1/dens)
    return x
def chain_scrape(L_):
    n = int(L_*SR); x = np.zeros(n + int(.2*SR)); tc = 0.0
    while tc < L_:
        k = int(.06*SR); tt = np.arange(k)/SR; c = (np.sin(2*np.pi*(900 + 800*rng.random())*tt) + .7*rng.standard_normal(k))*env(k, .001, .015)*.5
        i = int(tc*SR); x[i:i+k] += c; tc += .05 + .08*rng.random()
    return x + pad(lp_fast(rng.standard_normal(n+20), 20), len(x))*1.5
def hoof():
    n = int(.25*SR); tt = np.arange(n)/SR; crunch = pad(lp_fast(rng.standard_normal(n+8), 8), n)*env(n, .003, .05)*3
    return crunch + np.sin(2*np.pi*90*tt)*env(n, .002, .04)
def growl(L_=1.6, f0=70):
    n = int(L_*SR); tt = np.arange(n)/SR; base = np.sin(np.cumsum(2*np.pi*(f0 + 15*np.sin(2*np.pi*7*tt))/SR))
    rough = pad(lp_fast(rng.standard_normal(n+30), 30), n)*6*(1 + np.sin(2*np.pi*31*tt))
    return (base*.6 + rough*.5)*np.sin(np.pi*tt/L_)**.7
def glass_knock():
    n = int(.25*SR); tt = np.arange(n)/SR; return (np.sin(2*np.pi*1450*tt)*.5 + np.sin(2*np.pi*160*tt) + .5*rng.standard_normal(n))*env(n, .001, .04)
def stinger():
    n = int(.7*SR); tt = np.arange(n)/SR
    return sum(np.sin(2*np.pi*f*tt) for f in (987, 1046, 1396, 1480))*np.exp(-tt*5)*.25 + boom()[:n]*.9
n_w = int(T['end']*SR); t_w = np.arange(n_w)/SR                                              # вой ветра
add(pad(lp_fast(lp_fast(rng.standard_normal(n_w+90), 45), 45), n_w)*9*(0.5 + .5*np.sin(2*np.pi*.09*t_w)**2), 0, .35)
add(sleigh_bell(.5), .4, .5); add(sleigh_bell(.3), 1.6, .4)
n_tv = int((end(1) - L[1]['s'])*SR); t_tv = np.arange(n_tv)/SR; add(np.sin(2*np.pi*15750*t_tv)*.02 + rng.standard_normal(n_tv)*.02, L[1]['s'], .3)   # шум ТВ
for i in range(3): add(glass_knock(), wt(3, 'постучал') + i*.14, .8)
add(boom()[:int(.5*SR)]*.7, wt(4, 'погас'), .8); add(click(), wt(4, 'погас'), .8)
add(bells(end(5) - L[5]['s'], 4, .25), L[5]['s'], .5)                                       # далеко
add(bells(end(6) - L[6]['s'] + .5, 7, .7), L[6]['s'], .7); add(chain_scrape(end(6) - wt(6, 'цепь') + .3), wt(6, 'цепь'), .7)   # ближе
for k in np.arange(L[6]['s'], end(6), .55): add(hoof(), k, .7)
add(growl(1.4, 60)*.4, L[7]['s'] + .4, .4)
for k in np.arange(L[8]['s'] + .2, end(8), .45): add(hoof(), k, .6)
ws9 = [w['s'] for w in T['words'] if w['line'] == 9]
for x in [ws9[1], ws9[2], ws9[3]]: add(glass_knock(), x, 1.0); add(boom()[:int(.25*SR)]*.4, x, .5)
add(stinger(), wt(11, 'рога'), 1.0); add(bells(1.2, 9, .6), wt(11, 'рога') + .1, .6)
add(growl(2.2, 55), L[12]['s'] + .2, .8)
n_h = int((end(12) - L[12]['s'])*SR); t_h = np.arange(n_h)/SR
add(pad(lp_fast(rng.standard_normal(n_h+12), 12), n_h)*4*(np.sin(2*np.pi*.6*t_h) > 0), L[12]['s'], .5)   # хриплое дыхание
for k in np.arange(L[13]['s'], L[13]['e'], .5): add(hoof(), k, .8)
add(chain_scrape(L[13]['e'] - L[13]['s']), L[13]['s'], .6); add(bells(L[13]['e'] - L[13]['s'], 8, .6), L[13]['s'], .6)
add(growl(1.8, 50), wt(13, 'тобой') - .2, 1.0); add(stinger(), wt(13, 'тобой'), 1.0)
te = L[13]['e'] + .3
add(sleigh_bell(.9), te + .9, 1.0); add(sleigh_bell(.5), te + 1.6, .8)                     # одинокий колокольчик на титре
n2 = int((T['end'] - te - .9)*SR); t2 = np.arange(n2)/SR
add(np.sin(2*np.pi*55*t2)*np.minimum(1, t2/.5)*.5, te + .9, .6)
sfx /= max(1e-9, np.abs(sfx).max())

def save(fn, x):
    x = np.clip(x, -1, 1); d = (x*32767*.9).astype('<i2')
    with wave.open(fn, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(d.tobytes())
save(sys.argv[2], bed); save(sys.argv[3], sfx); print('ok', round(dur, 2))
