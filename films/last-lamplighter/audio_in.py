import numpy as np, wave
SR=48000;D=4.2;N=int(SR*D);t=np.arange(N)/SR;rs=np.random.RandomState(7);mix=np.zeros((N,2))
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
def bell(f_,at,g,pan=0):T=np.arange(int(1.6*SR))/SR;add((np.sin(2*np.pi*f_*T)+.35*np.sin(2*np.pi*f_*2.76*T)*np.exp(-T*5)+.25*np.sin(2*np.pi*2*f_*T))*np.exp(-T*2.6),at,g,pan)
def rise(at,d,g,lo=300,hi=1500):T=np.linspace(0,1,int(d*SR));add(nz(d,lo,hi)*np.sin(np.pi*T)**1.5,at,g,-.2,.2)
# inside the lamp (4.2 s): dark hum, his lantern lights the lamp, he swallows everything, the light comes back
for f_ in(55,82.4,110):add(np.sin(2*np.pi*f_*t+np.sin(2*np.pi*.7*t))*np.interp(t,[0,.3,1.1,1.3,2.1,2.7,3.25,3.35,4.2],[0,.9,.9,.5,.5,1.1,1.1,.3,.2]),0,.16)
for k in range(9):add(tone(1900+260*(k%3),.12,40,((1,1),(1.47,.6))),.1+k*.13+.03*(k%2),.05,(-1)**k*.5)          # chain
whoosh(1.12,.5,.7);thud(1.12,1.1)
for k,f_ in enumerate((523.3,659.3,784,1046.5)):bell(f_,1.12+k*.06,.32,(-1)**k*.4)
T=np.linspace(0,1,int(.75*SR));add(nz(.75,80,1400)*T**2.2,2.05,1.2,.5,-.2);thud(2.78,1.0)                       # everything goes dark
whoosh(3.3,.4,.8);thud(3.3,1.5)
for k,f_ in enumerate((523.3,784,1046.5,1318.5,1568)):bell(f_,3.3+k*.05,.36,(-1)**k*.4)
# short room
ir=rs.randn(int(1.1*SR),2)*np.exp(-np.arange(int(1.1*SR))/SR*5.)[:,None];n=2**18
for c in(0,1):w=np.fft.irfft(np.fft.rfft(mix[:,c],n)*np.fft.rfft(ir[:,c],n),n)[:N];mix[:,c]+=filt(w,200,6000)*.012
mix*=np.interp(t,[0,.02,4.1,4.2],[0,1,1,.6])[:,None];mix=np.tanh(mix*1.15);mix*=.89/np.abs(mix).max()
w=wave.open('out/mix_in.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes())
