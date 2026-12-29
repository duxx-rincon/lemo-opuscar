import numpy as np, wave
SR=48000;D=9.4;N=int(SR*D);t=np.arange(N)/SR;rs=np.random.RandomState(7);mix=np.zeros((N,2))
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
# morning, a question, then a rumble and the moon cracks
def bell(f_,at,g,pan=0):T=np.arange(int(1.6*SR))/SR;add((np.sin(2*np.pi*f_*T)+.35*np.sin(2*np.pi*f_*2.76*T)*np.exp(-T*5)+.25*np.sin(2*np.pi*2*f_*T))*np.exp(-T*2.6),at,g,pan)
def rise(at,d,g,lo=300,hi=1500):T=np.linspace(0,1,int(d*SR));add(nz(d,lo,hi)*np.sin(np.pi*T)**1.5,at,g,-.2,.2)
rise(.0,1.2,.5,200,2600)
T=np.arange(int(2.4*SR))/SR                                                             # the light comes over the street: a warm chord
for f_ in(130.8,196,261.6,329.6,392,523.3,659.3):
    for dt in(-1.2,.9):add(np.sin(2*np.pi*(f_+dt)*T+.33*np.sin(2*np.pi*5*T))*np.interp(T,[0,.8,1.6,2.4],[0,1,.7,0]),.1,.07,dt*.4)
for k,f_ in enumerate((523.3,659.3,784,1046.5,1318.5,1568)):bell(f_,.5+k*.09,.22,(-1)**k*.5)
for k in range(8):thud(1.0+k*.185,.14)                                                  # everybody jumps
def chirp(at,pan):
    for q in range(3):T=np.arange(int(.09*SR))/SR;add(np.sin(2*np.pi*(2600*T+9000*T*T))*np.sin(np.pi*T/.09)**2,at+q*.13,.07,pan)
chirp(1.6,.6);chirp(4.2,-.6)
for k in range(6):step(2.2+k*.092,.4,.6-.05*k,140)                                      # the kid runs up
bell(784,2.85,.14,.3);bell(988,3.2,.16,.3)
bell(659.3,4.3,.2);bell(784,4.42,.2);bell(1046.5,4.54,.2)                               # nobody ever asked him that
T=np.arange(int(4.75*SR))/SR;add((np.sin(2*np.pi*41*T)+.6*np.sin(2*np.pi*55*T+1))*(.7+.3*np.sin(2*np.pi*7*T))*np.interp(T,[0,.5,1.4,3.6,4.75],[0,.5,.35,.6,.2]),4.65,.42);add(nz(4.7,30,160)*np.interp(np.linspace(0,1,int(4.7*SR)),[0,.12,.7,1],[0,.6,.5,.1]),4.65,.5)
for k in range(9):T=np.arange(int(.05*SR))/SR;add(np.sin(2*np.pi*(900+90*k)*T)*np.exp(-T*70),5.1+k*.09,.16,rs.rand()-.5)   # pebbles
def crack(at,g,n):
    add(nz(.09,1200,11000)*env(.09,.02),at,g);add(nz(.5,90,1400)*env(.5,.02),at,g*.7);thud(at,g*.9)
    for k in range(n):q=.03+.02*rs.rand();add(nz(q,1500,9000)*env(q,.05),at+.03+.32*rs.rand()**1.3,g*(.25+.35*rs.rand()),rs.rand()*1.2-.6)
crack(6.3,.8,9);crack(7.25,1.0,14);crack(8.3,1.9,24)
T=np.arange(int(1.1*SR))/SR;add(np.sin(2*np.pi*(34*T+9*(1-np.exp(-T*9))))*np.exp(-T*2.2),8.3,1.6)                    # it drops on its chain
for k,q in enumerate((310,466,742,1130)):add(np.sin(2*np.pi*q*T+k)*np.exp(-T*(4+k*2)),8.31,.35/(1+k*.5),(-1)**k*.3)
for k in range(5):add(tone(300+60*k,.12,30),8.46+k*.075,.22,.2)
# short room
ir=rs.randn(int(1.1*SR),2)*np.exp(-np.arange(int(1.1*SR))/SR*5.)[:,None];n=2**20
for c in(0,1):w=np.fft.irfft(np.fft.rfft(mix[:,c],n)*np.fft.rfft(ir[:,c],n),n)[:N];mix[:,c]+=filt(w,200,6000)*.012
mix*=np.interp(t,[0,.01,9.4],[0,1,1])[:,None];mix=np.tanh(mix*1.15);mix*=.89/np.abs(mix).max()
w=wave.open('out/mix_s8.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes())
