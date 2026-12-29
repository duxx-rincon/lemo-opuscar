import numpy as np, wave
SR=48000;D=9.0;N=int(SR*D);t=np.arange(N)/SR;rs=np.random.RandomState(7);mix=np.zeros((N,2))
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
# wind, the sun hums; two hits that do nothing
w=nz(D,150,900)*(.65+.35*np.sin(2*np.pi*.6*t+1));add(w*np.interp(t,[0,1.3,1.5,3.6,3.95,4.1,4.9,5.3,6.2,6.35,7.2,9],[1,.9,.5,.35,.06,0,.5,.7,.6,.1,.5,.8]),0,.3,-.3,.3)
hum=(np.sin(2*np.pi*55*t)+.5*np.sin(2*np.pi*82.5*t+1))*(.8+.2*np.sin(2*np.pi*3*t));add(hum*np.interp(t,[0,1.3,2,3.6,3.95,4.1,5,7,7.6,9],[.3,.4,.9,1,.25,0,.3,.25,.1,.1]),0,.12)
i=0
for a_ in(.12,.31,.5,.69,.88,1.02):step(a_,.5*(1 if i<5 else 1.3),(-1)**i*.15,85);i+=1
for a_ in(1.45,1.72,2.15,2.42,2.85,3.12,3.55,3.8):thud(a_,.5)
whoosh(3.42,.5,.45,200);whoosh(4.1,.2,.9,500)
def gong(at,g,det):                                                                     # a dull clank: it rings, then dies
    thud(at,1.5*g);add(nz(.12,500,6000)*env(.12,.02),at,.8*g);T=np.arange(int(1.1*SR))/SR
    for k,(q,g_,dc) in enumerate([(147,.5,4),(208,.35,5),(371,.3,6),(556,.2,8),(890,.12,11)]):add(np.sin(2*np.pi*q*det*T+k)*np.exp(-T*dc),at,g_*g,(-1)**k*.2)
    for k in range(12):add(tone(1400+rs.rand()*2000,.07,55),at+.05+rs.rand()*.4,.05,rs.rand()*1.6-.8)
gong(4.14,1.,1.)
def fizz(at,d,f0,f1):T=np.arange(int(d*SR))/SR;add(np.sin(2*np.pi*np.cumsum(np.linspace(f0,f1,len(T)))/SR)*(1-T/d)**1.3,at,.13);add(nz(d,1500,7000)*(1-T/d)**2,at,.07)
fizz(4.5,.5,330,110)                                                                   # and goes out
for k,a_ in enumerate((5.52,5.63,5.74,5.85,5.95)):step(a_,.6,(-1)**k*.15,90)             # he runs
whoosh(6.08,.4,.5,250);whoosh(6.38,.2,1.,500)
gong(6.42,1.45,.84)
T=np.arange(int(.7*SR))/SR;add(np.sin(2*np.pi*92*T)*(.5+.5*np.sin(2*np.pi*11*T))*np.exp(-T*4),6.5,.35)   # his arms shake
fizz(6.85,.6,260,70)
for k in(0,1):thud(7.2+k*.26,.2)
for k in range(5):add(nz(.05,900,4000)*env(.05,.3),8.02+k*.12,.13,.2)                    # scratches his head
T=np.arange(int(.28*SR))/SR;add(np.sin(2*np.pi*np.cumsum(420+380*(T/.28)**2)/SR)*np.sin(np.pi*T/.28),8.12,.2)   # huh?
# short room
ir=rs.randn(int(1.1*SR),2)*np.exp(-np.arange(int(1.1*SR))/SR*5.)[:,None];n=2**19
for c in(0,1):w=np.fft.irfft(np.fft.rfft(mix[:,c],n)*np.fft.rfft(ir[:,c],n),n)[:N];mix[:,c]+=filt(w,200,6000)*.012
mix*=np.interp(t,[0,.01,8.75,9],[0,1,1,0])[:,None];mix=np.tanh(mix*1.15);mix*=.89/np.abs(mix).max()
w=wave.open('out/mix_s5b.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes())
