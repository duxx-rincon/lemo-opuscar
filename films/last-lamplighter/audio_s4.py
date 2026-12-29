import numpy as np, wave
SR=48000;D=6.0;N=int(SR*D);t=np.arange(N)/SR;rs=np.random.RandomState(7);mix=np.zeros((N,2))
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
# storm: strong gust at .4, then steady
w=nz(D,150,1000)*(.65+.35*np.sin(2*np.pi*.6*t+1));add(w*np.interp(t,[0,.35,.55,1,1.7,4.2,6],[.9,1,1.7,1.2,.9,.9,1.1]),0,.34,-.3,.3)
f=440+150*np.sin(2*np.pi*.7*t)+70*np.sin(2*np.pi*1.7*t);h=filt(rs.randn(N),250,900);h/=np.abs(h).max();add(np.sin(2*np.pi*np.cumsum(f)/SR)*(.4+.6*np.abs(h))*np.interp(t,[0,1.6,1.9,4.1,4.4,6],[1,1,.3,.3,1,1]),0,.05,.3)
whoosh(.5,.5,.6);thud(.76,.45);add(nz(.07,400,3000)*env(.07,.05),.76,.35)             # hand slaps the hat
for i in range(40):add(nz(.05,300,1800)*env(.05,.3),.1+i*.145,.09,-.3)                 # scarf flaps
for a_ in(.15,.95,1.35):step(a_,.4)
def crack(at,g=.5,p=0):add(nz(.05,900,7000)*env(.05,.03),at,g,p);add(nz(.35,120,1400)*env(.35,.05),at+.01,g*.7,p);thud(at,g*.7)
crack(1.6,.8,-.5)
i=0;a_=1.72
while a_<4.2:crack(a_,.42+.2*rs.rand(),-.5+.6*rs.rand());a_+=.13+.07*rs.rand()        # steps snapping
a_=1.75
while a_<4.2:step(a_,.45,(-1)**i*.15,85);a_+=.39/2;i+=1                                # he runs
add(nz(2.7,50,350)*env(2.7,.3),1.6,.55,-.3)                                            # the rumble
for i in range(7):crack(4.3+i*.24,.3-.03*i,-.5)
for i in range(4):step(4.4+i*.42,.4,0,75)
for i in range(6):add(nz(.12,80,500)*env(.12,.1),4.9+i*.17,.16*(1-i/8),-.6)            # far below
# short room
ir=rs.randn(int(1.1*SR),2)*np.exp(-np.arange(int(1.1*SR))/SR*5.)[:,None];n=2**19
for c in(0,1):w=np.fft.irfft(np.fft.rfft(mix[:,c],n)*np.fft.rfft(ir[:,c],n),n)[:N];mix[:,c]+=filt(w,200,6000)*.012
mix*=np.interp(t,[0,.01,5.75,6],[0,1,1,0])[:,None];mix=np.tanh(mix*1.15);mix*=.89/np.abs(mix).max()
w=wave.open('out/mix_s4.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes())
