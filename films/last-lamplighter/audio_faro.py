# Puerto Rico film, scene 1 (4 s): sea, wind, birds, the Corolla pulling in. Music and voice come later. -> out/pr/scene1.wav
import wave,os
import numpy as np
SR=48000;D=4.0;N=int(SR*D);t=np.arange(N)/SR;rs=np.random.RandomState(4)
def band(x,a,b):X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);X*=1/(1+(a/np.maximum(f,1))**4)/(1+(f/b)**4);return np.fft.irfft(X,len(x))
nz=lambda:rs.randn(N);nrm=lambda x:x/np.abs(x).max();ss=lambda a,b:np.clip((t-a)/(b-a),0,1)**2*(3-2*np.clip((t-a)/(b-a),0,1))
L=np.zeros(N);R=np.zeros(N)
def put(x,p=0.):
    global L,R;L+=x*np.sqrt((1-p)/2);R+=x*np.sqrt((1+p)/2)
# surf: two slow swells, different on each side
for p,ph in((-.7,0),(.7,1.4)):put(nrm(band(nz(),120,2600))*(.45+.55*np.sin(2*np.pi*t/3.7+ph)**2)*.13,p)
put(nrm(band(nz(),200,700))*.05)
# birds: short falling and rising whistles
def chirp(at,f0,f1,d,p,g):
    n=int(d*SR);u=np.arange(n)/n;f=f0+(f1-f0)*u+90*np.sin(2*np.pi*28*u*d);x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*u)**1.5*g;y=np.zeros(N);i=int(at*SR);y[i:i+n]=x[:N-i];put(y,p)
for a,p in((.18,-.6),(1.35,.55),(2.75,-.3)):
    for k in range(3):chirp(a+k*.13,3300+260*k,2700+420*k,.09,p,.05)
# the Corolla: comes from the left, slows down, idles
at=1.55;sp=np.clip((3.4-t)/1.65,0,1);on=ss(1.45,2.3);rpm=21+34*sp;ph=2*np.pi*np.cumsum(rpm)/SR
eng=sum(np.sin(ph*k+k*k*.7)/k**.8 for k in(1,2,3,4,5,6,8,10,12))*(1+.35*np.sin(ph/2));eng=nrm(band(np.tanh(eng*.9),45,1500));tyre=nrm(band(nz(),300,3200))*sp**1.2*on
car=eng*on*(.15+.09*sp)+tyre*.10;pan=np.clip(-.85+.85*ss(1.6,3.2),-1,0);L+=car*np.sqrt((1-pan)/2);R+=car*np.sqrt((1+pan)/2)
sq=ss(3.0,3.12)*(1-ss(3.3,3.42));f=1750-120*ss(3.0,3.4);put(np.sin(2*np.pi*np.cumsum(f)/SR)*sq*.018)
th=np.exp(-np.maximum(t-3.4,0)*22)*(t>=3.4);put(np.sin(2*np.pi*62*t)*th*.16)
x=np.stack([L,R],1);x*=np.minimum(1,t/.04)[:,None]*np.minimum(1,(D-t)/.03)[:,None];x=np.tanh(x*1.5);x*=.6/np.abs(x).max()
os.makedirs('out/pr',exist_ok=True);w=wave.open('out/pr/scene1.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes())
print('peak',np.abs(x).max(),'rms',np.sqrt((x**2).mean()))
