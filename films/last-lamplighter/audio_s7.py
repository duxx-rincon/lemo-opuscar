import numpy as np, wave
SR=48000;D=12.6;N=int(SR*D);t=np.arange(N)/SR;rs=np.random.RandomState(7);mix=np.zeros((N,2))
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
# quiet, footsteps, one tiny tink, a held breath, then all the lanterns and the sun
w=nz(D,150,900)*(.65+.35*np.sin(2*np.pi*.5*t+1));add(w*np.interp(t,[0,2.4,3.2,4.2,12.6],[.14,.12,.03,.02,.02]),0,.3,-.3,.3)
def bell(f_,at,g,pan=0):T=np.arange(int(1.6*SR))/SR;add((np.sin(2*np.pi*f_*T)+.35*np.sin(2*np.pi*f_*2.76*T)*np.exp(-T*5)+.25*np.sin(2*np.pi*2*f_*T))*np.exp(-T*2.6),at,g,pan)
def rise(at,d,g,lo=300,hi=1500):T=np.linspace(0,1,int(d*SR));add(nz(d,lo,hi)*np.sin(np.pi*T)**1.5,at,g,-.2,.2)
for k in range(6):thud(.08+k*.2214,.42)                                                 # he walks
for k in range(7):bell([523.3,659.3,784,587.3,880,784,1046.5][k],.15+k*.43,.09,(-1)**k*.6)   # lanterns around him
add(nz(.4,300,3500)*env(.4,.6),3.18,.9,-.4,.4)                                         # swing
thud(3.45,2.0);add(nz(.12,700,9000)*env(.12,.02),3.45,1.1);add(nz(.9,60,900)*env(.9,.04),3.46,.5)   # BAM
T=np.arange(int(1.8*SR))/SR
for k,(q,g_,dc) in enumerate([(196,.5,1.8),(294,.35,2.2),(523,.3,2.8),(784,.24,3.4),(1245,.14,4.8)]):add(np.sin(2*np.pi*q*T+k)*np.exp(-T*dc),3.45,g_*.8,(-1)**k*.2)
rise(3.8,1.0,.2,200,1500)
P=[523.3,587.3,659.3,784,880,1046.5,1174.7,1318.5,1568]
for k in range(90):x=rs.rand();bell(P[min(8,int(x*9))]*(1 if rs.rand()<.6 else 2),4.1+1.5*x,.05+.05*rs.rand(),rs.rand()*1.6-.8)   # they fly in, climbing
rise(4.1,1.9,1.1,120,2600);thud(5.4,1.5)
T=np.arange(int(2.9*SR))/SR                                                             # the sun comes on: a big warm chord
for f_ in(65.4,130.8,196,261.6,329.6,392,523.3,659.3,784):
    for dt in(-1.2,.9):add((np.sin(2*np.pi*(f_+dt)*T+.33*np.sin(2*np.pi*5*T))+.3*np.sin(4*np.pi*(f_+dt)*T))*np.interp(T,[0,1.3,2.0,2.9],[0,1,.9,.7])**1.5,4.1,.075,dt*.4)
for k,f_ in enumerate((1046.5,1318.5,1568,2093)):bell(f_,5.42+k*.07,.3,(-1)**k*.4)
thud(6.01,1.3);[(thud(6+(k+.44)*60/95,.55),add(tone(620,.12,30),6+(k+.44)*60/95,.14)) for k in range(10)];add(tone(620,.25,18),6.01,.4)   # the hammer lands on its head
# short room
ir=rs.randn(int(1.1*SR),2)*np.exp(-np.arange(int(1.1*SR))/SR*5.)[:,None];n=2**20
for c in(0,1):w=np.fft.irfft(np.fft.rfft(mix[:,c],n)*np.fft.rfft(ir[:,c],n),n)[:N];mix[:,c]+=filt(w,200,6000)*.012
mix*=np.interp(t,[0,.01,12.3,12.6],[0,1,1,0])[:,None];mix=np.tanh(mix*1.15);mix*=.89/np.abs(mix).max()
w=wave.open('out/mix_s7.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes())
