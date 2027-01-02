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
q_ = int((T['lines'][10]['e'] + .35)*SR); bed[q_:q_+int(.25*SR)] = 0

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
def chip(f, L_=.18, v=1.0, duty=.5):            # весёлый «игровой» звук: квадратная волна
    n = int(L_*SR); tt = np.arange(n)/SR; x = np.sign(np.sin(2*np.pi*f*tt) - (duty - .5)*2*0)
    return x*np.exp(-tt*6)*.12*v
def upbeat(t0, t1, v=1.0):                        # бодрая оригинальная мелодия в мажоре + бас
    mel = [523.25, 659.25, 783.99, 659.25, 698.46, 880.0, 783.99, 659.25, 587.33, 698.46, 659.25, 523.25]
    bass = [130.81, 130.81, 174.61, 196.0]; tc = t0; i = 0
    while tc < t1:
        add(chip(mel[i % 12], .2, v), tc, 1.0)
        if i % 2 == 0: add(chip(bass[(i//2) % 4], .35, v*1.2), tc, 1.0)
        tc += .2; i += 1
def whoosh(L_=.6):
    n = int(L_*SR); tt = np.arange(n)/SR; return pad(lp_fast(rng.standard_normal(n+12), 12), n)*4*np.sin(np.pi*tt/L_)
def zap():
    n = int(.5*SR); tt = np.arange(n)/SR; return (np.sign(np.sin(2*np.pi*(80 + 900*np.abs(np.sin(tt*60)))*tt))*.2 + rng.standard_normal(n)*.3)*np.exp(-tt*5)
def pop():
    n = int(.25*SR); tt = np.arange(n)/SR; return np.sin(2*np.pi*(300 + 1600*tt)*tt)*np.exp(-tt*10)*.6
def laugh_crowd(L_):
    n = int(L_*SR); x = np.zeros(n + SR)
    for k in range(14):
        tc = rng.random()*L_*.8; f0 = 180 + rng.random()*250; m = int((.6 + rng.random()*.8)*SR); tt = np.arange(m)/SR
        h = (np.sin(2*np.pi*f0*tt)*(np.sin(2*np.pi*(5 + rng.random()*3)*tt) > 0) + .3*rng.standard_normal(m))*np.sin(np.pi*tt/tt[-1])*.15
        i = int(tc*SR); x[i:i+m] += h
    return x
def cricket():
    n = int(1.2*SR); tt = np.arange(n)/SR; return np.sin(2*np.pi*4300*tt)*(np.sin(2*np.pi*28*tt) > .6)*(np.sin(2*np.pi*1.6*tt) > 0)*.15
def stinger():
    n = int(.8*SR); tt = np.arange(n)/SR
    return sum(np.sin(2*np.pi*f*tt) for f in (880, 932, 1244, 1318))*np.exp(-tt*5)*.22 + boom()[:n]*.9
upbeat(0.3, L[5]['e'] + .2, .9)                                             # весёлая часть
add(whoosh(), L[0]['s'] + .8, .5); add(whoosh(), L[1]['s'] + .1, .7)
add(zap(), wt(1, 'lightning') - .1, .8)
add(pop(), wt(2, 'teleport'), .9); add(pop(), wt(2, 'fridge') - .2, .9)
add(creak(.4), wt(2, 'fridge') - .2, .4)
add(boom()[:int(.3*SR)]*.4, wt(3, 'nothing'), .5)
add(whoosh(.8), L[5]['s'] + .3, .5); add(zap()*.6, L[5]['s'] + .8, .5)
n6 = int((end(7) - L[6]['s'])*SR); t6 = np.arange(n6)/SR                       # тишина и напряжение под прожектором
add(np.sin(2*np.pi*110*t6)*.15*np.minimum(1, t6/1.0), L[6]['s'], .5)
add(cricket(), wt(7, 'nothing') - .1, .8)
add(laugh_crowd(end(7) - wt(7, 'everyone') + .6), wt(7, 'everyone') - .6, .9)
add(boom(), L[8]['s'], 1.0); add(gust(3), L[8]['s'], .6)
tc9 = wt(9, 'crashed'); add(whoosh(.9), tc9 - .9, .8); add(boom(), tc9, 1.0); add(boom()*.7, tc9 + .3, .8)
for k in np.arange(L[9]['s'], end(10), .6): add(heart(), k, .6)
n10 = int((T['end'] - L[10]['s'])*SR); t10 = np.arange(n10)/SR
add(np.sin(np.cumsum(2*np.pi*(40 + 30*t10/t10[-1])/SR))*(.2 + .5*t10/t10[-1]), L[10]['s'], .7)
add(stinger(), wt(10, 'straight'), 1.0)
te = L[10]['e'] + .35
add(boom(), te + .25, 1.0)
for i, f in enumerate([523.25, 659.25, 783.99, 1046.5]): add(chip(f, .3, 1.2), te + .6 + i*.12, 1.0)
sfx /= max(1e-9, np.abs(sfx).max())

def save(fn, x):
    x = np.clip(x, -1, 1); d = (x*32767*.9).astype('<i2')
    with wave.open(fn, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(d.tobytes())
save(sys.argv[2], bed); save(sys.argv[3], sfx); print('ok', round(dur, 2))
