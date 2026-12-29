import numpy as np, wave
SR=48000;D=8.5;N=int(SR*D);t=np.arange(N)/SR;rs=np.random.RandomState(7);mix=np.zeros((N,2))
def filt(x,lo,hi):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X/(1+(f/hi)**6)*(1-1/(1+(f/max(lo,1))**4)),len(x))
def add(x,at,g=1,pan=0,pan2=None):
    i=int(at*SR);x=x[:max(0,N-i)];p=np.linspace(pan,pan if pan2 is None else pan2,len(x));mix[i:i+len(x),0]+=x*g*np.sqrt((1-p)/2);mix[i:i+len(x),1]+=x*g*np.sqrt((1+p)/2)
def nz(d,lo,hi):x=filt(rs.randn(int(d*SR)),lo,hi);return x/np.abs(x).max()
def env(d,pk,c=2.):x=np.linspace(0,1,int(d*SR));return np.where(x<pk,(x/pk)**c,((1-x)/(1-pk))**c)
def tone(f,d,dec,harm=((1,1),)):T=np.arange(int(d*SR))/SR;return sum(a*np.sin(2*np.pi*f*h*T+h)*np.exp(-T*dec*(.6+.4*h)) for h,a in harm)

def step(at,g=.3,pan=0,lo=95):add(nz(.1,90,1600)*env(.1,.06),at,g,pan);T=np.arange(int(.1*SR))/SR;add(np.sin(2*np.pi*lo*T)*np.exp(-T*38),at,g*.7,pan)
def whoosh(at,d=.35,g=.3,lo=300):add(nz(d,lo,3500)*env(d,.5),at-d*.4,g,-.4,.4)
def thud(at,g=.6):T=np.arange(int(.3*SR))/SR;add(np.sin(2*np.pi*(60*T+4*(1-np.exp(-T*32))))*np.exp(-T*12),at,g)
# lonely wind, then a note for every light
w=nz(D,150,900)*(.65+.35*np.sin(2*np.pi*.5*t+1));add(w*np.interp(t,[0,1.4,1.6,4.2,5.7,8.5],[.9,.8,.22,.2,.1,.04]),0,.3,-.3,.3)
thud(.12,.7)                                                                            # he sits
def bell(f_,at,g,pan=0):T=np.arange(int(1.6*SR))/SR;add((np.sin(2*np.pi*f_*T)+.35*np.sin(2*np.pi*f_*2.76*T)*np.exp(-T*5)+.25*np.sin(2*np.pi*2*f_*T))*np.exp(-T*2.6),at,g,pan)
def rise(at,d,g,lo=300,hi=1500):T=np.linspace(0,1,int(d*SR));add(nz(d,lo,hi)*np.sin(np.pi*T)**1.5,at,g,-.2,.2)
bell(523.3,2.22,.5);rise(2.2,.9,.22)                                                    # the first one lets go
def click(at,g=.5,pan=0):add(nz(.03,1500,9000)*env(.03,.05),at,g,pan);add(tone(310,.06,60),at,g*.5,pan)   # a flashlight switches on
click(2.12,.9)
for k_,a_ in enumerate((3.27,3.42,3.55,3.67,3.76,3.82)):click(a_,.6,(-1)**k_*.4)
for k,(f_,a_) in enumerate(((587.3,3.22),(659.3,3.42),(784,3.62),(880,3.8),(1046.5,3.98))):bell(f_,a_,.36,(-1)**k*.4)
P=[523.3,587.3,659.3,784,880,1046.5,1174.7,1318.5,1568]
for k in range(70):bell(P[rs.randint(len(P))]*(1 if rs.rand()<.7 else 2),4.3+3.6*rs.rand()**1.3,.05+.05*rs.rand(),rs.rand()*1.6-.8)
rise(4.1,1.8,.6,120,1200)
T=np.arange(int(4.3*SR))/SR                                                             # warm voices swell
for f_ in(130.8,196,261.6,329.6,392,523.3):
    for dt in(-1.2,.9):add(np.sin(2*np.pi*(f_+dt)*T+2.2*np.sin(2*np.pi*5*T)*.15)*np.interp(T,[0,1.4,3.6,4.3],[0,.8,1,.8]),4.2,.05,dt*.4)
# short room
ir=rs.randn(int(1.1*SR),2)*np.exp(-np.arange(int(1.1*SR))/SR*5.)[:,None];n=2**19
for c in(0,1):w=np.fft.irfft(np.fft.rfft(mix[:,c],n)*np.fft.rfft(ir[:,c],n),n)[:N];mix[:,c]+=filt(w,200,6000)*.012
mix*=np.interp(t,[0,.01,8.25,8.5],[0,1,1,0])[:,None];mix=np.tanh(mix*1.15);mix*=.89/np.abs(mix).max()
w=wave.open('out/mix_s6.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes())
