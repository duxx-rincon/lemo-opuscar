# Puts the approved beat (beat_dembow.py, version c) low under the complete film: drums at 1.6 s, silence at "Yo soy de Rincon". The picture is copied as it is.
# The film ends with "Yo soy de Rincon", half a second of silence, and a hit (PUM) together with one last stroke of the beat.
import wave,numpy as np,subprocess as sp
SR=48000;E=.319;T0=5*E
def rd(p):return np.frombuffer(sp.run(f'ffmpeg -nostdin -v error -i {p} -ac 2 -ar {SR} -f f32le -',shell=True,capture_output=True,check=True).stdout,'<f4').reshape(-1,2).astype(float)
V=rd('out/pr/v9.wav');B=rd('out/pr/beat-c.wav');n=1018*SR//30;V=np.vstack([V,np.zeros((max(0,n-len(V)),2))])[:n];t=np.arange(n)/SR
B*=10**(-22.5/20)/10**(-.691/20)/np.sqrt((B[int(2*SR):int(32*SR)]**2).mean())*.85
STOP=T0+96*E   # 32.22 s, on the beat
M=np.zeros((n,2));a=int(STOP*SR);M[:a]=B[:a]*np.clip((STOP-t[:a])/.03,0,1)[:,None]
PUM=839/30+5.4;V*=np.clip((32.92-t)/.05,0,1)[:,None]
i=int(PUM*SR);u=np.arange(n-i)/SR;rs=np.random.RandomState(3);N1=np.fft.rfft(rs.randn(len(u),2),axis=0);f=np.fft.rfftfreq(len(u),1/SR)[:,None];slam=np.fft.irfft(N1/(1+(180/np.maximum(f,1))**4)/(1+(f/2600)**4),len(u),axis=0);slam/=np.abs(slam).max()
low=np.sin(2*np.pi*np.cumsum(41+75*np.exp(-u*20))/SR);boom=(.62*low+.22*np.sin(2*np.pi*np.cumsum(82+150*np.exp(-u*20))/SR))*np.exp(-u*3.2);e=np.minimum(1,u/.0015)*np.clip((u[-1]-u)/.16,0,1)
s=int((T0+32*E)*SR);M[i:]+=((boom[:,None]+.42*slam*np.exp(-u*13)[:,None]+.10*slam*np.exp(-u*4)[:,None])*.85+B[s:s+n-i]*2.2)*e[:,None]
x=(V+M)*np.clip((n/SR-t)/.02,0,1)[:,None];x=np.tanh(x*1.05)/1.05;assert np.abs(x).max()<.95
w=wave.open('out/pr/mix.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes());w.close()
sp.run('ffmpeg -nostdin -y -v error -i out/pr/v11.mp4 -i out/pr/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart out/pr/completo-v11-dembow.mp4',shell=True,check=True)
r=lambda q,a,b:round(20*np.log10(np.sqrt((q[int(a*SR):int(b*SR)]**2).mean())+1e-9),1)
for a,b in((0,1.5),(1.6,6.2),(6.3,10),(10.2,21.9),(22,27.9),(28,32.1),(32.9,33.35),(33.37,33.6),(33.6,33.9)):print(a,b,'music',r(M,a,b),'dB, sounds',r(V,a,b))
print('peak',np.abs(x).max())
