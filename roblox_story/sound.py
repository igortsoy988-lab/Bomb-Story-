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
def mbox_note(f, L_=.6, v=1.0):                  # музыкальная шкатулка
    n = int(L_*SR); tt = np.arange(n)/SR
    return (np.sin(2*np.pi*f*tt) + .3*np.sin(2*np.pi*2*f*tt) + .12*np.sin(2*np.pi*3.01*f*tt))*np.exp(-tt*4)*.25*v
def music_box(t0, t1, v=1.0, detune=0.0):        # простая оригинальная мелодия в миноре, слегка «расстроенная»
    mel = [659.25, 587.33, 523.25, 493.88, 523.25, 440.0, 493.88, 392.0, 440.0, 523.25, 493.88, 440.0]
    tc = t0; i = 0
    while tc < t1:
        f = mel[i % len(mel)]*(1 + detune*np.sin(i))
        add(mbox_note(f, .7, v), tc, 1.0); tc += .42; i += 1
def beep2():
    n = int(.1*SR); tt = np.arange(n)/SR; return np.sin(2*np.pi*2400*tt)*env(n, .002, .04)*.5
def sob():
    n = int(.5*SR); tt = np.arange(n)/SR
    return (pad(lp_fast(rng.standard_normal(n+15), 15), n)*5*(np.sin(2*np.pi*7*tt) > .2) + .3*np.sin(2*np.pi*(320 - 120*tt)*tt))*np.sin(np.pi*tt/.5)*.5
def knock2():
    n = int(.18*SR); tt = np.arange(n)/SR; return (np.sin(2*np.pi*110*tt) + .5*rng.standard_normal(n))*env(n, .001, .03)
def stinger():
    n = int(.7*SR); tt = np.arange(n)/SR
    return sum(np.sin(2*np.pi*f*tt) for f in (987, 1046, 1396, 1480))*np.exp(-tt*5)*.22 + boom()[:n]*.8
music_box(0.2, L[3]['s'], .8)                                    # «счастливый» город
music_box(L[3]['s'], L[6]['s'], .55, .02)                         # мелодия начинает «плыть»
music_box(L[11]['s'], L[13]['e'], .45, .05)                       # в конце — совсем расстроенная
add(splash()[:int(.4*SR)]*.6, wt(0, 'слезу') + .7, .7)
for k in np.arange(L[1]['s'], end(1), .7): add(beep2(), k, .6)
add(creak(.6), L[1]['s'] + .3, .3); add(creak(.6), L[1]['s'] + 1.6, .3)
add(boom()[:int(.6*SR)]*.4, L[2]['s'] + .3, .4)
for k in np.arange(L[4]['s'], end(5), .9): add(heart(), k, .45)
add(splash()[:int(.3*SR)]*.4, wt(5, 'слеза') + .5, .5); add(beep2(), end(5) - .4, .9); add(beep2(), end(5) - .25, .9)
tk = wt(6, 'постучали')
for i in range(3): add(knock2(), tk + i*.35, 1.0)
add(stinger()*.6, L[7]['s'], .7)
for k in np.arange(L[8]['s'], end(8), .55): add(pad(lp_fast(rng.standard_normal(int(.35*SR)+10), 10), int(.35*SR))*2*env(int(.35*SR), .05, .15), k, .4)   # дыхание в шкафу
for k in np.arange(L[9]['s'], wt(9, 'остановился'), .45): add(step(), k, .55)
add(sob(), L[10]['s'] + .3, .9); add(sob(), L[10]['s'] + 1.0, .7)
add(clank()*.3, wt(12, 'снял') + .5, .5); add(stinger(), wt(12, 'мама'), 1.0)
add(sob()*.6, L[13]['s'] + .2, .5)
te = L[13]['e'] + .3
add(boom(), te + .5, .9); add(mbox_note(523.25, 1.5, 1.2), te + .8, 1.0); add(mbox_note(493.88*1.03, 1.5, 1.0), te + 1.3, 1.0)
n2 = int((T['end'] - te - .5)*SR); t2 = np.arange(n2)/SR
add(np.sin(2*np.pi*55*t2)*np.minimum(1, t2/.5)*.4, te + .5, .5)
sfx /= max(1e-9, np.abs(sfx).max())

def save(fn, x):
    x = np.clip(x, -1, 1); d = (x*32767*.9).astype('<i2')
    with wave.open(fn, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(d.tobytes())
save(sys.argv[2], bed); save(sys.argv[3], sfx); print('ok', round(dur, 2))
