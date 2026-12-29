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
# wind dies down, the sun hums, then the hit
w=nz(D,150,900)*(.65+.35*np.sin(2*np.pi*.6*t+1));add(w*np.interp(t,[0,1.3,1.5,3.6,3.95,4.1,6],[1,.9,.5,.35,.06,0,0]),0,.3,-.3,.3)
hum=(np.sin(2*np.pi*55*t)+.5*np.sin(2*np.pi*82.5*t+1))*(.8+.2*np.sin(2*np.pi*3*t));add(hum*np.interp(t,[0,1.3,2,3.6,3.95,4.1,6],[.3,.4,.9,1,.25,0,0]),0,.12)
i=0
for a_ in(.12,.31,.5,.69,.88,1.02):step(a_,.5*(1 if i<5 else 1.3),(-1)**i*.15,85);i+=1
for a_ in(1.45,1.72,2.15,2.42,2.85,3.12,3.55,3.8):thud(a_,.5)                           # heartbeat
whoosh(3.42,.5,.45,200);whoosh(4.1,.2,.9,500)                                          # wind up, swing
thud(4.14,1.7);add(nz(.12,700,9000)*env(.12,.02),4.14,1.)                              # HIT
T=np.arange(int(1.86*SR))/SR
for k,(q,g_,dc) in enumerate([(196,.5,1.6),(294,.35,2),(523,.3,2.6),(784,.24,3.2),(1245,.14,4.5),(1980,.1,6)]):add(np.sin(2*np.pi*q*T+k)*np.exp(-T*dc),4.14,g_*.8,(-1)**k*.2)  # the great lamp rings
add(nz(1.4,60,900)*env(1.4,.04),4.15,.5)
for k in range(26):add(tone(1400+rs.rand()*2600,.09,45),4.2+rs.rand()*.8,.07,rs.rand()*1.6-.8)   # glassy sparks
up=np.linspace(0,1,int(1.5*SR));Tu=np.arange(len(up))/SR
add(filt(rs.randn(len(up)),300,6000)*up**2*.25,4.46,.5);[add(np.sin(2*np.pi*f_*Tu+f_)*up**1.3,4.46,.08) for f_ in(261.6,329.6,392,523.3,659.3)]   # light swells
# short room
ir=rs.randn(int(1.1*SR),2)*np.exp(-np.arange(int(1.1*SR))/SR*5.)[:,None];n=2**19
for c in(0,1):w=np.fft.irfft(np.fft.rfft(mix[:,c],n)*np.fft.rfft(ir[:,c],n),n)[:N];mix[:,c]+=filt(w,200,6000)*.012
mix*=np.interp(t,[0,.01,5.75,6],[0,1,1,0])[:,None];mix=np.tanh(mix*1.15);mix*=.89/np.abs(mix).max()
w=wave.open('out/mix_s5.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes())
