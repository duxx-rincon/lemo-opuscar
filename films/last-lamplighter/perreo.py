# An original reggaeton beat (95 BPM, A minor), made from scratch for the dance. python3 perreo.py -> out/perreo.wav
import numpy as np, wave
SR=48000;B=60/95;S=B/4;D=6.6;N=int(SR*D);rs=np.random.RandomState(4);mix=np.zeros((N,2))
def add(x,at,g=1,pan=0):
    i=int(round(at*SR));x=x[:max(0,N-i)];mix[i:i+len(x),0]+=x*g*np.sqrt((1-pan)/2);mix[i:i+len(x),1]+=x*g*np.sqrt((1+pan)/2)
def filt(x,lo,hi):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X/(1+(f/hi)**6)*(1-1/(1+(f/max(lo,1))**4)),len(x))
T=lambda d:np.arange(int(d*SR))/SR
def kick():t=T(.3);return np.tanh(2.2*np.sin(2*np.pi*(50*t+5.5*(1-np.exp(-t*34))))*np.exp(-t*9))
def snare(p=1):t=T(.2);n=filt(rs.randn(len(t)),900,9000);n/=abs(n).max();return n*np.exp(-t*24)*.8+np.sin(2*np.pi*205*p*t)*np.exp(-t*26)*.7
def hat(d=30):t=T(.08);n=filt(rs.randn(len(t)),6000,16000);return n/abs(n).max()*np.exp(-t*d*1.6)
def saw(f,t,n=14):return sum(np.sin(2*np.pi*f*k*t)/k for k in range(1,n) if f*k<9000)
def bass(f,d):t=T(d);return np.tanh(1.8*(np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)))*np.minimum(1,t/.006)*np.minimum(1,(d-t)/.03)
def pluck(f,d=.34):t=T(d);return (.6*np.sin(2*np.pi*f*t)+.3*saw(f,t,8)*np.exp(-t*9)+.25*np.sin(2*np.pi*f*2.01*t)*np.exp(-t*14))*np.exp(-t*7)*np.minimum(1,t/.003)
def stab(fs,d):t=T(d);x=sum(saw(f*c,t,10) for f in fs for c in(.997,1.004));return filt(x,250,2600)*np.exp(-t*8)
def hey(f):                                            # a synth "eh!"
    t=T(.24);p=2*np.pi*np.cumsum(f*(1+.18*np.exp(-t*30)-.25*t))/SR;x=sum(np.sin(p*k)/k*sum(np.exp(-((f*k-c)/w)**2)*a for c,w,a in((560,120,1),(1850,200,.7),(2600,250,.4))) for k in range(1,22));return x*np.minimum(1,t/.01)*np.exp(-t*9)
m=lambda n:440*2**((n-69)/12)
ch=[(45,(57,60,64)),(41,(53,57,60)),(48,(55,60,64)),(43,(55,59,62))]      # Am F C G, two beats each
mel=[(0,76),(3,76),(6,79),(8,76),(10,74),(12,72),(14,74),(16,76),(19,76),(22,72),(24,71),(26,72),(28,74),(30,71)]
beats=10.45;steps=int(beats*4)
for q in range(steps):
    a=q*S;b=q%16
    if q%4==0:add(kick(),a,1.)
    if b in(3,6,11,14):add(snare(1 if b in(3,11) else 1.12),a,.62,.05)   # the dembow
    if b==15 and q>16:add(snare(1.3),a,.3,-.2)
    add(hat(),a,.13 if q%2 else .2,.3)
    r,c=ch[(q//8)%4]
    if q%8 in(0,3,6):add(bass(m(r-12 if r>43 else r),S*(2.6 if q%8<6 else 1.8)),a,.6)
    if q%8 in(3,6):add(stab([m(n) for n in c],.26),a,.09,-.25)
for q,n in mel+[(q+32,n) for q,n in mel]:
    if q<steps:add(pluck(m(n)),q*S,.42,.15);add(pluck(m(n)),q*S+3*S,.1,-.6)
for q in(14,26,30,34):add(hey(330),q*S,.55,-.1)
x=np.tanh(mix*1.1);t=np.arange(N)/SR;x*=np.interp(t,[0,.002,D-.25,D],[0,1,1,0])[:,None];x*=.9/abs(x).max()
w=wave.open('out/perreo.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes())
