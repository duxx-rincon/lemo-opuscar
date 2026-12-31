# Puerto Rico film, opening (7.4 s): parking lot by the sea, inside the car, then out through the windshield into the crowd. Music and voice come later. -> out/pr/scene1.wav
import wave,os
import numpy as np
SR=48000;D=7.4;CUT=3.9;N=int(SR*D);t=np.arange(N)/SR;rs=np.random.RandomState(4)
def band(x,a,b):X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);X*=1/(1+(a/np.maximum(f,1))**4)/(1+(f/b)**4);return np.fft.irfft(X,len(x))
nz=lambda:rs.randn(N);nrm=lambda x:x/np.abs(x).max()
def ss(a,b):u=np.clip((t-a)/(b-a),0,1);return u*u*(3-2*u)
L=np.zeros(N);R=np.zeros(N)
def put(x,p=0.):
    global L,R;L+=x*np.sqrt((1-p)/2);R+=x*np.sqrt((1+p)/2)
ins=ss(CUT,CUT+.03)*(1-ss(4.6,5.2));out=ss(4.7,5.6)   # inside the car / outside among the people
for p,ph in((-.7,0),(.7,1.4)):
    w=nz();put(nrm(band(w,120,2600))*(.45+.55*np.sin(2*np.pi*t/3.7+ph)**2)*(.09+.07*out)*(1-ins),p);put(nrm(band(w,60,420))*.07*ins,p)
def tone(at,f0,f1,d,p,g,vib=90):
    n=int(d*SR);u=np.arange(n)/n;f=f0+(f1-f0)*u+vib*np.sin(2*np.pi*28*u*d);x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*u)**1.5*g;y=np.zeros(N);i=int(at*SR);x=x[:N-i];y[i:i+len(x)]=x;put(y,p)
for a,p in((.15,-.6),(1.72,.55),(5.3,-.4),(6.7,.5)):
    for k in range(3):tone(a+k*.13,3300+260*k,2700+420*k,.09,p,.035)
# far chatter of a crowd: many buzzy voices through mouth-like filters, no words
def voice(f0,p,g):
    e=np.clip(np.interp(t,np.arange(0,D+.2,.11),rs.rand(int((D+.2)/.11)+2)[:len(np.arange(0,D+.2,.11))]*1.6-.5),0,1);f=f0*(1+.12*np.interp(t,np.arange(0,D+.4,.3),rs.randn(int((D+.4)/.3)+2)[:len(np.arange(0,D+.4,.3))]));ph=np.cumsum(f)/SR
    s=2*(ph%1)-1;put(nrm(band(s,rs.uniform(350,650),rs.uniform(900,1500)))*e*g,p)
for i in range(16):voice(rs.uniform(105,240),rs.uniform(-.9,.9),.012*(.25+1.6*out))
# steps on the walk
for k in range(9):
    a=4.75+k*.29+rs.uniform(-.03,.03);x=nrm(band(nz(),180,1500))*np.exp(-np.maximum(t-a,0)*45)*(t>=a)*.05;put(x,rs.uniform(-.6,.6))
# a breath of air as the camera goes out through the windshield; cloth when he turns
put(nrm(band(nz(),250,2200))*np.exp(-((t-5.0)/.24)**2)*.09);put(nrm(band(nz(),600,3000))*np.exp(-((t-3.5)/.10)**2)*.03)
x=np.stack([L,R],1);x*=np.minimum(1,t/.04)[:,None]*np.minimum(1,(D-t)/.05)[:,None];x=np.tanh(x*1.6);x*=.5/np.abs(x).max()
os.makedirs('out/pr',exist_ok=True);w=wave.open('out/pr/scene1.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes())
for a,b in((0,3.9),(3.9,4.6),(5,7.4)):print(a,b,'rms',round(float(np.sqrt((x[int(a*SR):int(b*SR)]**2).mean())),3))
