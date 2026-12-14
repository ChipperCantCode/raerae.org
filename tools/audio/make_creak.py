# Synthesize a wooden cabinet-door creak (stick-slip friction through wood body resonances).
import numpy as np, wave, sys
def lfilter(b,a,x):
    # 2-pole resonator: y[n]=b0*x[n]-a1*y[n-1]-a2*y[n-2]
    y=np.zeros_like(x); b0=b[0]; a1=a[1]; a2=a[2]; y1=y2=0.0
    for i in range(len(x)):
        v=b0*x[i]-a1*y1-a2*y2; y[i]=v; y2=y1; y1=v
    return y
sr=22050; rng=np.random.default_rng(7)
def creak(dur, f0, f1, wob, seed):
    r=np.random.default_rng(seed); n=int(dur*sr); out=np.zeros(n)
    t=0.0
    while t<dur-0.02:
        p=t/dur
        rate=f0+(f1-f0)*p + wob*np.sin(2*np.pi*1.7*t+seed) + r.normal(0,4)   # pulses per second
        rate=max(rate,18)
        i=int(t*sr)
        amp=(np.sin(np.pi*p)**0.7)*(0.6+0.4*np.sin(2*np.pi*3.1*t+seed))*r.uniform(.7,1.0)
        out[i]+=amp*(1 if r.random()>.15 else -.6)
        t+=1.0/rate
    # wood body: a few damped resonators
    y=np.zeros(n)
    for fc,bw,g in [(310,60,1.0),(690,90,.8),(1180,140,.55),(2350,260,.3),(3900,500,.12)]:
        R=np.exp(-np.pi*bw/sr); th=2*np.pi*fc/sr
        y+=g*lfilter([1-R],[1,-2*R*np.cos(th),R*R],out)
    return y
n=int(2.6*sr); mix=np.zeros(n)
a=creak(2.2,38,72,9,1); mix[:len(a)]+=a
b=creak(1.9,55,34,7,2); o=int(.35*sr); mix[o:o+len(b)]+=.8*b[:n-o]
mix+=rng.normal(0,.0015,n)                       # faint room air
fade=int(.08*sr); mix[-fade:]*=np.linspace(1,0,fade)
mix/=np.max(np.abs(mix))*1.25
with wave.open(sys.argv[1],'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((mix*32767).astype('<i2').tobytes())
print('ok', len(mix)/sr, 's')
