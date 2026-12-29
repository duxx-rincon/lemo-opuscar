import numpy as np, wave
SR=48000;D=6.0;N=int(SR*D);t=np.arange(N)/SR;rs=np.random.RandomState(7);mix=np.zeros((N,2))
def filt(x,lo,hi):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X/(1+(f/hi)**6)*(1-1/(1+(f/max(lo,1))**4)),len(x))
def add(x,at,g=1,pan=0,pan2=None):
    i=int(at*SR);x=x[:max(0,N-i)];p=np.linspace(pan,pan if pan2 is None else pan2,len(x));mix[i:i+len(x),0]+=x*g*np.sqrt((1-p)/2);mix[i:i+len(x),1]+=x*g*np.sqrt((1+p)/2)
def nz(d,lo,hi):x=filt(rs.randn(int(d*SR)),lo,hi);return x/np.abs(x).max()
def env(d,pk,c=2.):x=np.linspace(0,1,int(d*SR));return np.where(x<pk,(x/pk)**c,((1-x)/(1-pk))**c)
def tone(f,d,dec,harm=((1,1),)):T=np.arange(int(d*SR))/SR;return sum(a*np.sin(2*np.pi*f*h*T+h)*np.exp(-T*dec*(.6+.4*h)) for h,a in harm)

def step(at,g=.3,pan=0):add(nz(.1,90,1400)*env(.1,.06),at,g,pan);T=np.arange(int(.1*SR))/SR;add(np.sin(2*np.pi*95*T)*np.exp(-T*38),at,g*.7,pan)
def whoosh(at,d=.35,g=.3):add(nz(d,300,3500)*env(d,.5),at-d*.4,g,-.4,.4)
for a_ in(.05,.2,.35,1.12,1.28,1.42):step(a_,.45)
add(nz(.28,300,4500)*env(.28,.75),.48,.4,-.3,.2)
# tap: bell, knock, flame
add(tone(880,1.2,4,((1,1),(2.76,.5),(5.4,.35),(8.9,.2))),.8,.2,-.25);add(nz(.12,400,8000)*np.exp(-np.arange(int(.12*SR))/SR*40),.8,.55,-.2)
T=np.arange(int(.4*SR))/SR;add(np.sin(2*np.pi*(55*T+4*(1-np.exp(-T*30))))*np.exp(-T*9),.8,.5);add(nz(.6,60,900)*env(.6,.12),.82,.45,-.2)
whoosh(1.46,.6,.6)
# the city lights up: a wave of small clicks and flames that grows, then a warm swell
for i in range(170):
    q=1.5+1.25*(i/170)**.75+rs.rand()*.04;f=900+rs.rand()*1900;add(tone(f,.12,26,((1,1),(2.7,.3))),q,.028+.02*rs.rand(),rs.rand()*1.7-.85)
for i in range(26):add(nz(.09,500,6000)*env(.09,.06),1.52+i*.045,.09,rs.rand()*1.6-.8)
add(nz(1.35,70,700)*np.interp(np.linspace(0,1,int(1.35*SR)),[0,.75,1],[0,1,0]),1.5,.5)
whoosh(2.86,.3,.35)
for i in range(16):step(2.9+i*.088,.26,(-1)**i*.5)                                   # the crowd walks by
def hum(f):n=int(.3*SR);T=np.arange(n)/SR;p=2*np.pi*np.cumsum(f*(1+.08*np.sin(T*23+f)))/SR;return filt(sum(np.sin(p*k)/k for k in range(1,12)),250,1500)*env(.3,.3)
for i in range(16):x=hum(110+rs.rand()*150);add(x/np.abs(x).max(),2.86+rs.rand()*1.1,.05,rs.rand()*1.6-.8) # chatter
whoosh(4.3,.25,.22)
# quiet street: crickets, a sign creak and one sigh
for a_ in(4.55,4.95,5.4,5.78):
    for j in range(3):T=np.arange(int(.035*SR))/SR;add(np.sin(2*np.pi*4300*T)*env(.035,.4),a_+j*.052,.07,.5)
T=np.arange(int(.26*SR))/SR;add(filt(np.sign(np.sin(2*np.pi*np.cumsum(190+90*np.sin(T*13))/SR)),500,2600)*env(.26,.4),4.48,.035,.4)
add(nz(.5,350,1700)*env(.5,.3),5.36,.17,-.1)
# short room
ir=rs.randn(int(1.1*SR),2)*np.exp(-np.arange(int(1.1*SR))/SR*5.)[:,None];n=2**19
for c in(0,1):w=np.fft.irfft(np.fft.rfft(mix[:,c],n)*np.fft.rfft(ir[:,c],n),n)[:N];mix[:,c]+=filt(w,200,6000)*.012
mix*=np.interp(t,[0,.01,5.75,6],[0,1,1,0])[:,None];mix=np.tanh(mix*1.15);mix*=.89/np.abs(mix).max()
w=wave.open('out/mix_s2.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes())
