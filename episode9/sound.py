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
s15 = T['lines'][9]['s']
rise = np.clip((t - s15) / 8, 0, 1)
bed += 0.12*rise*np.sin(2*np.pi*220*t)*(0.5+0.5*np.sin(2*np.pi*3*t))
fade = np.minimum(1, t/1.5) * np.minimum(1, (dur - t)/0.5)
bed *= fade; bed /= np.abs(bed).max()
q_ = int((T['lines'][13]['e'] + 2.4)*SR); bed[q_:q_+int(.35*SR)] = 0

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
add(whistle(1.2), 0.0, .8); add(boom(), wt(0, 'упала') + .1, 1.0); add(gust(3), wt(0, 'упала') + .2, .6)
n0 = int((end(1) - L[0]['s'])*SR); t0_ = np.arange(n0)/SR
add(np.sin(2*np.pi*(110 + 8*np.sin(2*np.pi*.5*t0_))*t0_)*.3, wt(0, 'упала') + .3, .4)       # гул столба
add(boom()[:int(.4*SR)], wt(1, 'дёрнулось'), .8); add(creak(.6), wt(1, 'дёрнулось'), .4)
add(click(), L[2]['s'] + .2, .6)
tc = L[3]['s']; rate = 2.0                                               # отсчёт до слияния
while tc < L[11]['s'] + .6:
    add(click()*.5, tc, .35); rate = min(14, rate*1.05); tc += 1/rate
for k in np.arange(L[3]['s'], L[11]['s'], .9): add(heart(), k, .35)
add(clank()*.5, L[4]['s'] + .2, .5)
add(step(), L[5]['s'] + .1, .4)
add(gust(3)*.5, L[6]['s'], .4); add(splash()*.4, wt(6, 'карьер'), .4)
for k in np.arange(L[7]['s'], end(8), .26): add(step(), k, .6)
for k in np.arange(L[7]['s'], end(8), .6): add(heart(), k, .45)
add(gust(3)*.6, L[9]['s'], .5); add(clank(), wt(9, 'сунул') + .5, .8)
n10 = int((end(10) - L[10]['s'])*SR); t10 = np.arange(n10)/SR
add(np.sin(np.cumsum(2*np.pi*(200 + 900*t10/max(t10[-1],1e-3))/SR))*.35*np.minimum(1, t10/.5), L[10]['s'], .6)   # металл раскаляется
add(whistle(.8)*.5, L[11]['s'] + .1, .4); add(boom(), wt(11, 'вспыхнула'), 1.0); add(splash(), wt(11, 'вспыхнула') + .05, .9)
t12 = L[12]['s']; te13 = L[13]['e']
n12 = int((te13 + .5 - t12)*SR); tt12 = np.arange(n12)/SR; ramp = tt12/tt12[-1]
add(np.sin(np.cumsum(2*np.pi*(38 + 40*ramp)/SR))*(.15 + .6*ramp**2), t12, .9)        # нарастающий гул
tc = t12 + .3; gap = 1.0                                                            # сердце всё быстрее
while tc < te13 + .4:
    add(heart(), tc, .5 + .4*(tc - t12)/(te13 - t12 + .4)); gap = max(.35, gap*.86); tc += gap
for i in range(10): add(splash()[:int(.15*SR)]*.4, t12 + 1.0 + i*.4, .25)            # пузыри
ts13 = wt(13, 'светились'); add(boom(), ts13, 1.0)
n_s = int(1.2*SR); tt_s = np.arange(n_s)/SR; add(np.sin(2*np.pi*1320*tt_s)*np.exp(-tt_s*2.5)*.4, ts13, .6)   # высокий звон
add(crack(), ts13 + .05, .5)
q0 = te13 + .5; add(boom(), q0, 1.0)
for i in range(30): add(splash()[:int(.2*SR)]*.5, q0 + .1 + i*.06, .4)               # вода вскипает
for k in np.arange(q0 + .4, q0 + 1.9, .25): add(beep()*.7, k, .5)                     # писк отсчёта
qe = q0 + 1.9                                                                        # обрыв в тишину
te = qe + .35
add(boom(), te, 1.0)
n = int((T['end'] - te)*SR); tt = np.arange(n)/SR
add((np.sin(2*np.pi*55*tt) + .5*np.sin(2*np.pi*82.4*tt))*np.minimum(1, tt/.3)*.5, te, .8)
sfx /= max(1e-9, np.abs(sfx).max())

def save(fn, x):
    x = np.clip(x, -1, 1); d = (x*32767*.9).astype('<i2')
    with wave.open(fn, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(d.tobytes())
save(sys.argv[2], bed); save(sys.argv[3], sfx); print('ok', round(dur, 2))
