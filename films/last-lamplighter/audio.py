import numpy as np, wave
SR=48000;D=5.0;N=int(SR*D);t=np.arange(N)/SR;rs=np.random.RandomState(7);mix=np.zeros((N,2))
def filt(x,lo,hi):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X/(1+(f/hi)**6)*(1-1/(1+(f/max(lo,1))**4)),len(x))
def add(x,at,g=1,pan=0,pan2=None):
    i=int(at*SR);x=x[:max(0,N-i)];p=np.linspace(pan,pan if pan2 is None else pan2,len(x));mix[i:i+len(x),0]+=x*g*np.sqrt((1-p)/2);mix[i:i+len(x),1]+=x*g*np.sqrt((1+p)/2)
def nz(d,lo,hi):x=filt(rs.randn(int(d*SR)),lo,hi);return x/np.abs(x).max()
def env(d,pk,c=2.):x=np.linspace(0,1,int(d*SR));return np.where(x<pk,(x/pk)**c,((1-x)/(1-pk))**c)
def tone(f,d,dec,harm=((1,1),)):T=np.arange(int(d*SR))/SR;return sum(a*np.sin(2*np.pi*f*h*T+h)*np.exp(-T*dec*(.6+.4*h)) for h,a in harm)
wind=nz(D,150,900)*(.6+.4*np.sin(2*np.pi*.45*t+1));add(wind*np.interp(t,[0,.15,1.38,1.42,2.7,2.8,3.2,5],[0,1,1,.35,.35,.1,.7,.45]),0,.35,-.3,.3)
drone=sum(np.sin(2*np.pi*f*t+f) for f in(36.7,55,73.4,77.8));add(drone*np.interp(t,[0,.2,1.4,2.7,2.74],[0,1,.8,1.6,0]),0,.07)
add(nz(1.1,120,1500)*env(1.1,.55),.12,.55,-.6,.4)                       # dolly whoosh
for a,f in((.25,210),(.95,170)):T=np.arange(int(.45*SR))/SR;add(np.sign(np.sin(2*np.pi*(f*T+30*T*T)))*nz(.45,300,2200)*env(.45,.4),a,.10,.4)  # iron creaks
for a in(1.42,1.60,1.98,2.14):add(np.sin(2*np.pi*(52*np.arange(int(.22*SR))/SR+3*np.exp(-np.arange(int(.22*SR))/SR*40)))*env(.22,.06),a,.6) # heart
add(nz(.5,500,3500)*env(.5,.5),1.5,.10,.1)                              # breath
T=np.arange(int(1.3*SR))/SR;ph=2*np.pi*np.cumsum(90*2**(T/1.3*2.2))/SR;add((np.sin(ph)+.5*np.sin(2.01*ph)+.8*nz(1.3,400,6000))*(T/1.3)**2.5,1.42,.22) # riser
add(nz(.24,300,5000)*env(.24,.8),2.55,.75,-.5,.4)                       # swing
# impact 2.80
T=np.arange(int(1.6*SR))/SR;add(np.sin(2*np.pi*(38*T+6*(1-np.exp(-T*22))))*np.exp(-T*3.2),2.8,1.15)
add(nz(.5,60,7000)*np.exp(-np.arange(int(.5*SR))/SR*14),2.8,.95)
add(tone(311,2.,3.2,((1,1),(2.76,.7),(5.4,.5),(8.93,.35),(13.3,.2))),2.8,.26,.2)
for i in range(46):d=.03+rs.rand()*.05;add(nz(d,900+rs.rand()*1500,3500+rs.rand()*5000)*env(d,.08),2.84+rs.rand()**1.6*1.1,.05+rs.rand()*.16,rs.rand()*1.6-.8) # shards
add(nz(2.0,45,1100)*np.interp(np.arange(int(2*SR))/SR,[0,.45,1.,2],[0,1,.5,.12]),2.88,.7,.4,-.2)  # ignition roar
add(nz(.8,200,4000)*env(.8,.35),3.12,.45,.5,-.5)
def pad(f,d):T=np.arange(int(d*SR))/SR;return sum(np.sin(2*np.pi*f*k*T*(1+dt)+k*dt*900)/k**1.5 for k in range(1,7) for dt in(-.003,0,.0035))
P=np.arange(int(1.85*SR))/SR;pe=np.interp(P,[0,.35,1.2,1.85],[0,1,.75,.0])
for i,f in enumerate((73.4,146.8,220,293.7,370,440,587.3)):add(pad(f,1.85)*pe,3.15,.034,(i-3)*.2)
for a,f in((3.3,293.7),(4.14,440)):add(tone(f,1.7,1.7,((.5,.5),(1,1),(1.19,.5),(1.5,.35),(2,.6),(2.6,.25),(3.9,.12))),a,.13,-.2) # city bells
for i in range(26):add(nz(.012,1500,9000)*env(.012,.2),4.1+rs.rand()*.85,.03+rs.rand()*.08,rs.rand()*1.6-.8) # embers
# short room
ir=rs.randn(int(1.1*SR),2)*np.exp(-np.arange(int(1.1*SR))/SR*5.)[:,None];n=2**19
for c in(0,1):w=np.fft.irfft(np.fft.rfft(mix[:,c],n)*np.fft.rfft(ir[:,c],n),n)[:N];mix[:,c]+=filt(w,200,6000)*.012
mix*=np.interp(t,[0,.01,4.75,5],[0,1,1,0])[:,None];mix=np.tanh(mix*1.15);mix*=.89/np.abs(mix).max()
w=wave.open('out/mix.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes())
