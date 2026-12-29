import numpy as np, wave
SR=48000;D=6.0;N=int(SR*D);t=np.arange(N)/SR;rs=np.random.RandomState(7);mix=np.zeros((N,2))
def filt(x,lo,hi):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X/(1+(f/hi)**6)*(1-1/(1+(f/max(lo,1))**4)),len(x))
def add(x,at,g=1,pan=0,pan2=None):
    i=int(at*SR);x=x[:max(0,N-i)];p=np.linspace(pan,pan if pan2 is None else pan2,len(x));mix[i:i+len(x),0]+=x*g*np.sqrt((1-p)/2);mix[i:i+len(x),1]+=x*g*np.sqrt((1+p)/2)
def nz(d,lo,hi):x=filt(rs.randn(int(d*SR)),lo,hi);return x/np.abs(x).max()
def env(d,pk,c=2.):x=np.linspace(0,1,int(d*SR));return np.where(x<pk,(x/pk)**c,((1-x)/(1-pk))**c)
def tone(f,d,dec,harm=((1,1),)):T=np.arange(int(d*SR))/SR;return sum(a*np.sin(2*np.pi*f*h*T+h)*np.exp(-T*dec*(.6+.4*h)) for h,a in harm)

OFF=4.72
def pop(at,f=420,g=.22,pan=0):T=np.arange(int(.11*SR))/SR;add(np.sin(2*np.pi*(f*T+2600*T*T))*env(.11,.12),at,g,pan)
def thud(at,g=.6):T=np.arange(int(.3*SR))/SR;add(np.sin(2*np.pi*(60*T+4*(1-np.exp(-T*32))))*np.exp(-T*12),at,g)
# sunny tune (marimba, bass, claps), 126 bpm, cut dead when the sun fails
B=60/126;music=np.zeros(N)
def mel(f,at,g,d=.5,dec=9,h=((1,1),(3.9,.22),(9.2,.05))):
    x=tone(f,d,dec,h);i=int(at*SR);x=x[:max(0,N-i)];music[i:i+len(x)]+=x*g
hz=lambda n:440*2**((n-69)/12)
for i,n in enumerate((72,76,79,76, 81,79,76,79, 77,81,84,81, 79,83,86,83, 84,79,76,79)):mel(hz(n),i*B/2,.15)
for i,n in enumerate((48,55,45,52,53,48,55,50,48,55)):mel(hz(n-0),i*B,.34,.45,6,((1,1),(2,.35),(3,.1)))
for i in range(10):
    k=int((i*B+B/2)*SR);x=nz(.08,1200,7000)*env(.08,.05)*.09;music[k:k+len(x)]+=x
cut=int(OFF*SR);music[cut:]=0;music[cut-200:cut]*=np.linspace(1,0,200);add(music,0,1)
# tape-stop as the light dies
T=np.arange(int(.55*SR))/SR;ph=2*np.pi*np.cumsum(420*np.exp(-T*5)+38)/SR;add((np.sin(ph)+.4*np.sin(2*ph))*np.exp(-T*3.2),OFF,.42)
for i in range(26):                                                                       # everyone's footsteps
    a_=.04+i*.115+rs.rand()*.05;add(nz(.05,300,2600)*env(.05,.05),a_,.10+.07*rs.rand(),rs.rand()*1.6-.8)
def bark(at,f,g):                                                                         # the dog
    n_=int(.13*SR);T=np.arange(n_)/SR;p=2*np.pi*np.cumsum(f*(1+.7*np.exp(-((T-.035)/.03)**2)))/SR;x=filt(sum(np.sin(p*k)/k**.6 for k in range(1,12))+.5*rs.randn(n_),350,2600)*env(.13,.2);add(x/np.abs(x).max(),at,g,.45)
bark(.42,330,.2);bark(.62,350,.16)
for a_,f_ in((.1,3300),(.2,3800),(1.25,3500),(1.34,4000),(1.43,3600)):                   # birds
    T=np.arange(int(.07*SR))/SR;add(np.sin(2*np.pi*(f_*T-9000*T*T))*env(.07,.3),a_,.05,-.5)
for i in range(16):                                                                       # people talking, far off
    n_=int(.16*SR);T=np.arange(n_)/SR;q_=130+rs.rand()*130;x=filt(sum(np.sin(2*np.pi*q_*k*T*(1+.1*T))/k for k in range(1,12)),250,1300)*env(.16,.4);add(x/np.abs(x).max(),.05+i*.16+rs.rand()*.06,.035,rs.rand()*1.6-.8)
add(nz(1.9,250,2600)*env(1.9,.6),1.0,.16,-.2,.2)                                         # camera rises to the lamp
for i,f in enumerate((1046.5,1318.5,1568,2093)):add(tone(f,.8,5),2.0+i*.05,.07,-.4+i*.27) # sun sparkle
def yay(f):n=int(.55*SR);T=np.arange(n)/SR;p=2*np.pi*np.cumsum(f*(1+.25*np.minimum(T*5,1)))/SR;return filt(sum(np.sin(p*k)/k for k in range(1,14)),500,2300)*env(.55,.3)
for a in(3.05,3.72,4.4):add(nz(.3,400,4000)*env(.3,.5),a-.1,.3,-.4,.4)
for i in range(5):pop(3.75+i*.045,330+i*90,.17,-.6+i*.3)                               # flowers pop up
for i in range(5):x=yay(180+rs.rand()*190);add(x/np.abs(x).max(),4.36+rs.rand()*.05,.035,rs.rand()*1.6-.8)
def buzz(d):T=np.arange(int(d*SR))/SR;return np.sign(np.sin(2*np.pi*58*T))*nz(d,200,3500)*np.exp(-T*6)
for a,q in((OFF,.8),(5.3,.35),(5.52,.4),(5.8,.55)):thud(a,q);add(buzz(.3),a,q*.5,rs.rand()-.5)
def gasp(f):n=int(.38*SR);T=np.arange(n)/SR;return filt(rs.randn(n),f*.7,f*1.6)*env(.38,.35)
for i in range(9):x=gasp(700+rs.rand()*900);add(x/np.abs(x).max(),OFF+.05+rs.rand()*.1,.13,rs.rand()*1.6-.8)
thud(5.12,1.0);add(nz(.5,120,3000)*env(.5,.03,1.5),5.12,.55)                            # crust breaks
for i in range(12):add(nz(.05,800,6000)*env(.05,.05),5.18+rs.rand()*.6,.14,rs.rand()*1.6-.8)
g2=np.interp(t,[0,OFF,OFF+.35,6],[0,0,1,1]);add(nz(D,150,900)*g2,0,.32,-.3,.3)
add(sum(np.sin(2*np.pi*f*t+f) for f in(36.7,55,73.4,87.3))*g2,0,.09)
# short room
ir=rs.randn(int(1.1*SR),2)*np.exp(-np.arange(int(1.1*SR))/SR*5.)[:,None];n=2**19
for c in(0,1):w=np.fft.irfft(np.fft.rfft(mix[:,c],n)*np.fft.rfft(ir[:,c],n),n)[:N];mix[:,c]+=filt(w,200,6000)*.012
mix*=np.interp(t,[0,.01,5.75,6],[0,1,1,0])[:,None];mix=np.tanh(mix*1.15);mix*=.89/np.abs(mix).max()
w=wave.open('out/mix_c2.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes())
