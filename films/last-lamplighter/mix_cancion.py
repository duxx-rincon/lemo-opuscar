# Puts the user's song (out/pr/song.wav, not in the repository) low under the complete Puerto Rico film. The build-up runs under "En este pueblo", the beat drops on the turn of the camera (1.6 s), all music stops at "Yo soy de Rincon" and comes back for the last line.
import wave,numpy as np,subprocess as sp
SR=48000
def rd(p):
    w=wave.open(p);return np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,2)/32768
sp.run('ffmpeg -nostdin -y -v error -i out/pr/completo-v5.mp4 -ac 2 -ar 48000 out/pr/v5.wav',shell=True,check=True)
S=rd('out/pr/song.wav');V=rd('out/pr/v5.wav');n=len(V);t=np.arange(n)/SR
# the exact sample of the drop: first low hit after 18.3 s
m=S.mean(1);X=np.fft.rfft(m);f=np.fft.rfftfreq(len(m),1/SR);lo=np.fft.irfft(X*((f>25)&(f<140)),len(m));h=240
e=np.sqrt((lo[:len(lo)//h*h].reshape(-1,h)**2).mean(1));i0=int(18.2*SR/h);DROP=(i0+np.argmax(e[i0:i0+200]>.35*e[i0:i0+200].max()))*h/SR
CUT=1.6;STOP=32.60;BACK=33.68
# even out the song: its quiet part comes up, its loud part goes down
k=int(.8*SR);p=np.convolve((S**2).mean(1),np.ones(k)/k,'same');lev=np.sqrt(p)+.02;S=S*(lev**-.55)[:,None]
M=np.zeros_like(V)
def lay(at,end,src):
    a,b=int(at*SR),min(int(end*SR),n);s=int(src*SR);M[a:b]+=S[s:s+b-a][:b-a]
lay(0,STOP,DROP-CUT);lay(BACK,n/SR,DROP)
act=(t<STOP)|(t>BACK);M*=(.10/np.sqrt((M[act]**2).mean()))
pts=[(0,.0),(.25,.7),(1.5,.8),(1.6,1.25),(2.3,1.1),(3.5,.85),(6.5,.85),(10,.85),(27.3,.85),(27.7,1.2),(28.4,1.2),(28.7,.8),(STOP-.04,.8),(STOP,0),(BACK-.01,0),(BACK,1.2),(34.9,1.1),(n/SR,0)]
M*=np.interp(t,*zip(*pts))[:,None]
x=V*.9+M;pk=np.abs(x).max();x=np.tanh(x*1.15)/1.15;x*=min(1,.89/np.abs(x).max())
w=wave.open('out/pr/mix.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes())
r=lambda q,a,b:round(float(np.sqrt((q[int(a*SR):int(b*SR)]**2).mean())),3)
print('drop',DROP,'peak',pk)
for a,b in((0,1.6),(1.6,2.6),(3,6.7),(6.7,10.6),(10.6,14),(14,22.4),(22.4,27.3),(27.6,28.4),(28.7,32.5),(32.65,33.6),(33.7,34.9)):print(a,b,'song',r(M,a,b),'film',r(V,a,b))
