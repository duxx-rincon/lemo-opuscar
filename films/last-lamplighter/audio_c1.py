import numpy as np, wave
SR=48000;D=6.0;N=int(SR*D);t=np.arange(N)/SR;rs=np.random.RandomState(7);mix=np.zeros((N,2))
def filt(x,lo,hi):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X/(1+(f/hi)**6)*(1-1/(1+(f/max(lo,1))**4)),len(x))
def add(x,at,g=1,pan=0,pan2=None):
    i=int(at*SR);x=x[:max(0,N-i)];p=np.linspace(pan,pan if pan2 is None else pan2,len(x));mix[i:i+len(x),0]+=x*g*np.sqrt((1-p)/2);mix[i:i+len(x),1]+=x*g*np.sqrt((1+p)/2)
def nz(d,lo,hi):x=filt(rs.randn(int(d*SR)),lo,hi);return x/np.abs(x).max()
def env(d,pk,c=2.):x=np.linspace(0,1,int(d*SR));return np.where(x<pk,(x/pk)**c,((1-x)/(1-pk))**c)
def tone(f,d,dec,harm=((1,1),)):T=np.arange(int(d*SR))/SR;return sum(a*np.sin(2*np.pi*f*h*T+h)*np.exp(-T*dec*(.6+.4*h)) for h,a in harm)

wind=nz(D,150,900)*(.6+.4*np.sin(2*np.pi*.45*t+1));add(wind*np.interp(t,[0,.1,1.3,2.5,4.5,5.1,5.3,6],[.6,1,.8,.6,.6,.6,.25,.2]),0,.36,-.3,.3)
drone=sum(np.sin(2*np.pi*f*t+f) for f in(36.7,55,73.4,87.3));add(drone*np.interp(t,[0,.05,1.62,1.64,2.4,4.8,5.0],[.8,1.2,.9,1.4,.9,.8,0]),0,.07)
add(nz(1.2,120,1600)*env(1.2,.42),0.02,.7,.5,-.4)                      # pull-back whoosh
def buzz(d):T=np.arange(int(d*SR))/SR;return np.sign(np.sin(2*np.pi*58*T))*nz(d,200,3500)*np.exp(-T*6)
for a,g in((.72,.4),(1.36,.3),(1.62,.65),(2.5,.3),(2.74,.35),(3.62,.25)):        # the sun flickers: thump + electric rattle
    T=np.arange(int(.5*SR))/SR;add(np.sin(2*np.pi*(44*T+4*(1-np.exp(-T*30))))*np.exp(-T*9),a,g*1.4);add(buzz(.3),a,g*.5,rs.rand()-.5)
def gasp(f):n=int(.38*SR);T=np.arange(n)/SR;return filt(rs.randn(n),f*.7,f*1.6)*env(.38,.35)
for i in range(9):x=gasp(700+rs.rand()*900);add(x/np.abs(x).max(),1.68+rs.rand()*.18,.12,rs.rand()*1.6-.8)
for a in(1.22,2.3,3.2):add(nz(.4,300,3000)*env(.4,.5),a-.12,.28,-.4,.4)  # cut whooshes
for i in range(7):                                                      # block boots on snowy stone
    a=3.23+i*.28
    if a<4.45:add(nz(.12,90,1400)*env(.12,.06),a,.5,.1);T=np.arange(int(.12*SR))/SR;add(np.sin(2*np.pi*95*T)*np.exp(-T*38),a,.35)
sc=nz(1.12,900,6500)*(.55+.45*np.sin(2*np.pi*23*np.arange(int(1.12*SR))/SR));add(sc*env(1.12,.12,.6),3.2,.16,.4,.2)  # hammer scrape
for i in range(8):f=300+rs.rand()*250;n=int(.09*SR);T=np.arange(n)/SR;add(np.sin(2*np.pi*(f*T+900*T*T))*env(.09,.3),3.24+i*.05,.05,rs.rand()*1.6-.8) # crowd hops
add(nz(.3,300,4500)*env(.3,.75),4.72,.55,-.3,.3)
T=np.arange(int(.34*SR))/SR;add(np.sin(2*np.pi*np.cumsum(1150-2300*T)/SR)*env(.34,.2,.5),2.70,.16,-.3)  # faint: slide whistle
T=np.arange(int(.3*SR))/SR;add(np.sin(2*np.pi*(70*T+3*(1-np.exp(-T*40))))*np.exp(-T*14),3.02,.9,-.3);add(nz(.14,150,2500)*env(.14,.05),3.02,.5,-.3)
# TAP 5.12
add(tone(880,1.4,3.6,((1,1),(2.76,.5),(5.4,.35),(8.9,.2))),5.02,.24,-.25);add(nz(.12,400,8000)*np.exp(-np.arange(int(.12*SR))/SR*40),5.02,.6,-.2)
T=np.arange(int(.5*SR))/SR;add(np.sin(2*np.pi*(55*T+4*(1-np.exp(-T*30))))*np.exp(-T*8),5.02,.6)
add(nz(.7,60,900)*np.interp(np.arange(int(.7*SR))/SR,[0,.08,.7],[0,1,0]),5.05,.55,-.2)  # flame catches
P=np.arange(int(.86*SR))/SR
def pad(f,d):T=np.arange(int(d*SR))/SR;return sum(np.sin(2*np.pi*f*k*T*(1+dt)+k*dt*900)/k**1.6 for k in range(1,6) for dt in(-.003,0,.0035))
for i,f in enumerate((146.8,220,293.7,370,440)):add(pad(f,.86)*np.interp(P,[0,.12,.86],[0,1,.6]),5.04,.035,(i-2)*.25)
for i,f in enumerate((587.3,740,880,1174.7)):add(tone(f,.8,5,((1,1),(2,.3),(3,.12))),5.1+i*.085,.10,.3-i*.2) # music-box rise
def yay(f):n=int(.55*SR);T=np.arange(n)/SR;p=2*np.pi*np.cumsum(f*(1+.25*np.minimum(T*5,1)))/SR;return filt(sum(np.sin(p*k)/k for k in range(1,14)),500,2300)*env(.55,.3)
for i in range(9):x=yay(170+rs.rand()*190);add(x/np.abs(x).max(),5.16+rs.rand()*.12,.055,rs.rand()*1.6-.8)
# short room
ir=rs.randn(int(1.1*SR),2)*np.exp(-np.arange(int(1.1*SR))/SR*5.)[:,None];n=2**19
for c in(0,1):w=np.fft.irfft(np.fft.rfft(mix[:,c],n)*np.fft.rfft(ir[:,c],n),n)[:N];mix[:,c]+=filt(w,200,6000)*.012
mix*=np.interp(t,[0,.01,5.75,6],[0,1,1,0])[:,None];mix=np.tanh(mix*1.15);mix*=.89/np.abs(mix).max()
w=wave.open('out/mix_c1.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes())
