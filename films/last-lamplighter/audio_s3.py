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
# wind all the way, howling at the end
w=nz(D,150,900)*(.6+.4*np.sin(2*np.pi*.5*t+1));add(w*np.interp(t,[0,1.5,2.8,4.2,4.4,6],[.3,.4,.6,.8,1.3,1.4]),0,.34,-.3,.3)
f=430+130*np.sin(2*np.pi*.7*t)+60*np.sin(2*np.pi*1.7*t);h=filt(rs.randn(N),250,900);h/=np.abs(h).max();add(np.sin(2*np.pi*np.cumsum(f)/SR)*(.4+.6*np.abs(h))*np.interp(t,[0,4.2,4.5,6],[0,0,1,1]),0,.05,.3)
add(nz(.08,300,3000)*env(.08,.05),.3,.4,-.3)                                          # grabs the handle
whoosh(.55,.3,.5);thud(.76,.8);add(nz(.1,200,2500)*env(.1,.05),.76,.4)                 # up onto the shoulder
whoosh(1.08,.24,.3)
for a_ in(1.24,1.4):step(a_,.4)
whoosh(1.5,.3,.35)
i=0;a_=1.56
while a_<2.8:step(a_,.55,(-1)**i*.15,80);a_+=.294;i+=1                                  # stone steps
whoosh(2.95,1.1,.75,120)                                                              # the camera flies back
for i in range(12):add(tone(1500-i*30,.05,60),3.0+i*.1,.05*(1-i/14),.1)                # his steps, far away
thud(3.5,.9);add(nz(1.2,60,500)*env(1.2,.08),3.5,.4)                                  # the size of it
whoosh(4.3,.3,.45)
for i in range(4):step(4.4+i*.43,.4,0,75)
for b in(4.6,5.05,5.5):
    for j in range(7):add(nz(.02,1800,6000)*env(.02,.1),b+j*.042,.13,-.1)              # teeth chatter
# short room
ir=rs.randn(int(1.1*SR),2)*np.exp(-np.arange(int(1.1*SR))/SR*5.)[:,None];n=2**19
for c in(0,1):w=np.fft.irfft(np.fft.rfft(mix[:,c],n)*np.fft.rfft(ir[:,c],n),n)[:N];mix[:,c]+=filt(w,200,6000)*.012
mix*=np.interp(t,[0,.01,5.75,6],[0,1,1,0])[:,None];mix=np.tanh(mix*1.15);mix*=.89/np.abs(mix).max()
w=wave.open('out/mix_s3.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes())
