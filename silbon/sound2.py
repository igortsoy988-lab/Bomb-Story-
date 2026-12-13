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
q_ = int((T['lines'][13]['e'] + .25)*SR); bed[q_:] = 0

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
def whistle5(vol=1.0, speed=1.0):   # свист до-ре-ми-фа-соль: синус + вибрато + дыхание
    notes = [523.25, 587.33, 659.25, 698.46, 783.99]; out = []
    for f in notes:
        n = int(.42/speed*SR); tt = np.arange(n)/SR
        tone = np.sin(2*np.pi*f*tt + 2.5*np.sin(2*np.pi*5.5*tt)/5.5) + .08*rng.standard_normal(n)
        out.append(tone*np.minimum(1, tt/.04)*np.minimum(1, (tt[-1]-tt)/.06)*vol)
        out.append(np.zeros(int(.05*SR)))
    return np.concatenate(out)*.5
def howl(L_=2.2, f0=520):
    n = int(L_*SR); tt = np.arange(n)/SR; f = f0 + 160*np.sin(np.pi*tt/L_) - 60*tt/L_
    ph = np.cumsum(2*np.pi*f/SR); x = np.sin(ph) + .3*np.sin(2*ph) + .1*np.sin(3*ph)
    return x*np.sin(np.pi*tt/L_)**1.5*.4
def knock():
    n = int(.18*SR); tt = np.arange(n)/SR; return (np.sin(2*np.pi*120*tt) + .5*rng.standard_normal(n))*env(n, .001, .03)
def bone():
    n = int(.12*SR); tt = np.arange(n)/SR; return (np.sin(2*np.pi*1900*tt) + np.sin(2*np.pi*2700*tt) + .6*rng.standard_normal(n))*env(n, .0005, .012)*.7
add(whistle5(.35), 0.6, .5)                                                   # тихий свист под правилом
n1 = int(2.4*SR); t1 = np.arange(n1)/SR
tz = wt(1, 'заглох'); add(pad(lp_fast(rng.standard_normal(n1+40), 40), n1)*8*(np.sin(2*np.pi*11*t1) > 0)*np.maximum(0, 1 - t1/(tz - L[1]['s'] + .6)), L[1]['s'], .5)   # мотор кашляет и глохнет
add(gust(5)*.7, L[2]['s'], .5)
add(whistle5(1.0), wt(3, 'свист') - .05, 1.0)                                 # ГРОМКО, совсем рядом
add(gust(3)*.4, L[4]['s'], .3)
for i, f0 in enumerate([520, 470, 600, 440]): add(howl(2.4 - i*.2, f0), wt(5, 'завыли') + i*.25, .5)   # собаки
add(whistle5(.45, .9), L[7]['s'], .5); add(whistle5(.18, .8), L[7]['s'] + 2.4, .5)                 # всё тише
add(boom()[:int(.5*SR)]*.7, wt(8, 'упало') + .2, .9)                          # мешок упал
for i in range(9): add(bone(), wt(9, 'стук') + i*.32 + (i%3)*.05, .6)       # кости
for w in [x for x in T['words'] if x['line'] == 10][:3]: add(bone(), w['s'], 1.0); add(boom()[:int(.3*SR)]*.6, w['s'], .6)
for k in np.arange(L[11]['s'] + .3, end(11) + .6, .24): add(step(), k, .65)
tk = wt(12, 'колочу')
for i in range(6): add(knock(), tk + i*.2, 1.0)
add(creak(1.4), L[13]['s'] + .1, .7)                                          # дверь
add(whistle5(.3, .85), wt(13, 'засвистел') - .1, .8)                            # тихо засвистел
te = L[13]['e'] + .25                                                          # резкая тишина
n = int((T['end'] - te - 1.2)*SR)
add(whistle5(.55, .7)[:max(1, n)], te + .9, .8)
n2 = int((T['end'] - te - .9)*SR); t2 = np.arange(n2)/SR
add(np.sin(2*np.pi*55*t2)*np.minimum(1, t2/.5)*.5, te + .9, .6)                                # последнее эхо свиста на титре
def stinger():                                   # резкий удар-скример: низ + диссонанс
    n = int(.6*SR); tt = np.arange(n)/SR
    x = sum(np.sin(2*np.pi*f*tt) for f in (1046, 1108, 1480, 1568))*np.exp(-tt*6)*.25
    return x + boom()[:n]*.8
add(stinger(), wt(0, 'рядом') + .35, 1.0)
s11 = L[11]['s'] - .15; d11 = L[12]['s'] - L[11]['s']
add(stinger(), s11 + d11*.35, .9); add(stinger(), s11 + d11*.75, .9)
for w in [x for x in T['words'] if x['line'] == 10][:3]: add(stinger()*.7, w['s'], .7)
n_b = int((L[13]['e'] - L[12]['e'])*SR); t_b = np.arange(n_b)/SR
add(np.sin(np.cumsum(2*np.pi*(36 + 20*t_b/max(t_b[-1],1e-3))/SR))*(.2 + .6*t_b/max(t_b[-1],1e-3)), L[12]['e'], .7)   # гул нарастает у двери
sfx /= max(1e-9, np.abs(sfx).max())

def save(fn, x):
    x = np.clip(x, -1, 1); d = (x*32767*.9).astype('<i2')
    with wave.open(fn, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(d.tobytes())
save(sys.argv[2], bed); save(sys.argv[3], sfx); print('ok', round(dur, 2))
