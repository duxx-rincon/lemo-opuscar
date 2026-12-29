# Sound of the new opening (20.7 s), then the film as it was from 17.5 s on. Needs out/voice.wav, out/music_cut.wav and out/mix_voice.wav (audio_voice.py).
# python3 audio_start.py -> out/mix_start.wav (opening) and out/mix_v13.wav (whole film)
import wave
import numpy as np
from start import VS,D
from timing import TOOK,VO
SR=48000;N=int(D*SR);t=np.arange(N)/SR;rs=np.random.RandomState(5);rms=lambda x:np.sqrt((x**2).mean())
def rd(f):w=wave.open(f);return np.frombuffer(w.readframes(10**9),'<i2').reshape(-1,w.getnchannels())/32768
def wr(f,x):w=wave.open(f,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes())
# voice: the same recording, the same treatment
raw=rd('out/voice.wav')[:,0];c=int(.004*SR)
def piece(a,b,g):x=raw[int(a*SR):int(b*SR)].copy()*g;d=int(.03*SR) if (a,b,g)==TOOK[-1] else c;x[:c]*=np.linspace(0,1,c);x[-d:]*=np.linspace(1,0,d);return x
hw=piece(*TOOK[0])
for q in TOOK[1:]:x=piece(*q);hw=np.concatenate([hw[:-c],hw[-c:]+x[:c],x[c:]])
raw=np.concatenate([raw,np.zeros(int(61.5*SR)-len(raw))]);raw[int(60*SR):int(60*SR)+len(hw)]=hw;k=int(.012*SR)
def lay(L,n):
    v=np.zeros(n)
    for a,b,o in L:x=raw[int(a*SR):int(b*SR)].copy();x[:k]*=np.linspace(0,1,k);x[-3*k:]*=np.linspace(1,0,3*k);i=int(o*SR);x=x[:n-i];v[i:i+len(x)]+=x
    return v
f=lay(VO,int(68.7*SR));old=rd('out/mix_voice.wav');g=.16/rms(f[np.abs(f)>.01]);f=f*g
i,j=int(17.5*SR),int(20.2*SR);m=old[i:j].mean(1);G=(m@f[i:j])/(f[i:j]@f[i:j]);print('level of the film',round(G,3))   # so that the voice is as loud as in the rest
vo=lay(VS,N)*g
# the two lines made with a copy of the narrator's voice (voice_copy.py): (file, start, end, where), evened out to the tone and loudness of the recording
NEW=[('out/copy0.wav',.9,2.16,1.16),('out/copy1.wav',.04,1.12,4.72),('out/copy1.wav',1.48,3.36,6.3),('out/copy2.wav',.02,2.0,8.95)]
def tone(x):
    n=8192;W=np.hanning(n);P=np.mean([np.abs(np.fft.rfft(x[i:i+n]*W))**2 for i in range(0,len(x)-n,n//2) if rms(x[i:i+n])>.01],0);q=np.fft.rfftfreq(n,1/SR);b=[90,200,400,800,1600,3200,5000,7000,9000,11500]
    d=np.array([10*np.log10(P[(q>=u)&(q<v)].mean()) for u,v in zip(b,b[1:])]);return np.sqrt(np.array(b[:-1])*np.array(b[1:])),d-d[1:4].mean()
fq,own=tone(raw[:int(55*SR)]);act=lambda x:rms(x[np.abs(x)>.02*np.abs(x).max()/.5])
lv=act(np.concatenate([raw[int(a*SR):int(b*SR)] for a,b,_ in VO if a<56]))
for f_,a,b,o in NEW:
    z=rd(f_)[:,0];d=np.clip(own-tone(z)[1],-4,4)*.7;X=np.fft.rfft(z);q=np.fft.rfftfreq(len(z),1/SR);z=np.fft.irfft(X*10**(np.interp(np.log(q+1),np.log(fq),d)/20),len(z));z*=.84*lv/act(z)
    x=z[int(a*SR):int(b*SR)].copy()*g;x[:k]*=np.linspace(0,1,k);x[-3*k:]*=np.linspace(1,0,3*k);i=int(o*SR);vo[i:i+len(x)]+=x
# sounds
fx=np.zeros((N,2))
def filt(x,lo,hi):X=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X/(1+(q/hi)**6)*(1-1/(1+(q/max(lo,1))**4)),len(x))
def add(x,at,a=1,p=0,p2=None):i=int(at*SR);x=x[:max(0,N-i)];q=np.linspace(p,p if p2 is None else p2,len(x));fx[i:i+len(x),0]+=x*a*np.sqrt((1-q)/2);fx[i:i+len(x),1]+=x*a*np.sqrt((1+q)/2)
def nz(d,lo,hi):x=filt(rs.randn(int(d*SR)),lo,hi);return x/np.abs(x).max()
def bell(h,at,a,p=0,d=2.6):T=np.arange(int(1.4*SR))/SR;add((np.sin(2*np.pi*h*T)+.35*np.sin(2*np.pi*h*2.76*T)*np.exp(-T*5))*np.exp(-T*d),at,a,p)
def swell(at,d,a,lo,hi,e=1.5):T=np.linspace(0,1,int(d*SR));add(nz(d,lo,hi)*np.sin(np.pi*T)**e,at,a,-.4,.4)
def thud(at,a):T=np.arange(int(.5*SR))/SR;add(np.sin(2*np.pi*(52*T+4*(1-np.exp(-T*32))))*np.exp(-T*7),at,a)
def click(at,a,h=1800):T=np.arange(int(.05*SR))/SR;add(np.sin(2*np.pi*h*T)*np.exp(-T*160)+nz(.05,1500,7000)*np.exp(-T*220),at,a)
def hum(a,b,l,fs=(55,82.4,110)):
    n=int((b-a)*SR);T=np.arange(n)/SR;e=np.minimum(1,np.minimum(T/.35,(b-a-T)/.2))
    for h in fs:add(np.sin(2*np.pi*h*T+np.sin(2*np.pi*.7*T))*e,a,l)
for q in range(7):add(nz(.09,1800,5200)*np.hanning(int(.09*SR)),.4+q*.37+.07*(q%3),.05,(-1)**q*.6)      # birds, far away
hum(1.6,2.95,.09)                                                                                    # "there is no electricity"
for q in range(9):add(nz(.08,90,1500)*np.linspace(1,0,int(.08*SR))**2,2.95+q*.17,.13,(-1)**q*.3)       # steps
click(5.08,.5);click(5.2,.25,1300)                                                                     # the cord
for q in range(9):bell([784,880,988,1175][q%4]*(1+q//4*.5),5.16+q*.06,.13,-.5+q*.12,6)                  # bulbs
for q in range(14):bell(523*2**([0,2,4,7,9][q%5]/12+q//5),6.35+q*.07,.1,(-1)**q*.5,5)                   # windows
swell(7.4,1.3,.35,200,1400);hum(7.6,8.75,.22);thud(8.0,.7)                                             # the shadow
swell(8.8,2.3,.12,250,900)                                                                             # wind round the old man
hum(11.2,13.6,.24);
for q in range(10):add(nz(.05,2500,7000)*np.exp(-np.arange(int(.05*SR))/SR*70),11.5+q*.2+.04*(q%3),.06,(-1)**q*.4)   # chain
thud(13.58,1.0);swell(13.45,.5,.5,300,3500)
for q,h in enumerate((523.3,659.3,784,1046.5)):bell(h,13.58+q*.06,.3,(-1)**q*.4)
T=np.linspace(0,1,int(.75*SR));add(nz(.75,80,1400)*T**2.2,14.95,.9,.4,-.2)
for q in range(12):bell(1046*2**(-[0,2,4,7,9][q%5]/12-q//5),15.85+q*.04,.1,(-1)**q*.5,9)                # the lights go out
swell(15.8,.6,.35,300,2500);thud(16.35,1.4);click(16.35,.6,500)
T=np.arange(int(1.1*SR))/SR;add(np.sin(2*np.pi*np.cumsum(180*np.exp(-T*2.2))/SR)*np.exp(-T*2),16.35,.5)   # the power dies
swell(16.6,4.6,.5,250,1100,.6)                                                                         # cold wind
for q in range(26):click(18.5+q*.082+.015*(q%3),.05,2300+300*(q%2))                                     # teeth
# music from its start; one bar (3.195 s) more than before, so it goes on without a jump when the film comes in
u=rd('out/music_cut.wav')[:N];sp=np.zeros(N)
for a,b,o in VS+[n[1:] for n in NEW]:sp[max(0,int((o-.12)*SR)):int((o+b-a+.05)*SR)]=1
w=int(.3*SR);cs=np.cumsum(np.concatenate([np.zeros(w//2+1),sp,np.zeros(w-w//2)]));sp=((cs[w:]-cs[:-w])/w)[:N]
um=rms(rd('out/music_cut.wav')[:int(37*SR)]);u=u/um*(.062-.018*sp)[:,None]*np.interp(t,[14.9,15.3,16.3,16.45,17.2,18],[1,.8,.8,.25,.4,1])[:,None]
on=fx[np.abs(fx).max(1)>.002];fx*=(.06/rms(on))*(1.15-.5*sp)[:,None]
x=(np.tanh((u+fx+vo[:,None])*1.35)/1.35)*G;x*=np.interp(t,[0,.01],[0,1])[:,None]
print('peak',round(np.abs(x).max(),2));x=np.clip(x,-.95,.95)
np.save('out/vo_start.npy',vo)
wr('out/mix_start.wav',x*np.interp(t,[D-.3,D],[1,0])[:,None])
c0=int(17.5*SR);X=int(.03*SR);r=np.linspace(0,1,X)[:,None];y=np.concatenate([x[:N-X],x[N-X:]*(1-r)+old[c0-X:c0]*r,old[c0:]]);wr('out/mix_v13.wav',y)
S=sp>.98;db=lambda v:round(20*np.log10(rms(v)),1);print('voice',db(vo[S]),'music',db(u[S]),'sounds',db(fx[S]),'| whole opening',db(x),'film after',db(old[c0:c0+10*SR]),'| length',len(y)/SR)
