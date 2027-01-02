# Puts the approved beat (beat_dembow.py, version c) low under the complete film: drums at 1.6 s, a hit and then silence at "Yo soy de Rincon", back with the drums for the last line. The picture is copied as it is.
import wave,numpy as np,subprocess as sp
SR=48000;E=.319;T0=5*E
def rd(p):return np.frombuffer(sp.run(f'ffmpeg -nostdin -v error -i {p} -ac 2 -ar {SR} -f f32le -',shell=True,capture_output=True,check=True).stdout,'<f4').reshape(-1,2).astype(float)
V=rd('out/pr/completo-v7-limpio.mp4');B=rd('out/pr/beat-c.wav');n=int(1064/30*SR);V=np.vstack([V,np.zeros((max(0,n-len(V)),2))])[:n];t=np.arange(n)/SR
B*=10**(-22.5/20)/10**(-.691/20)/np.sqrt((B[int(2*SR):int(32*SR)]**2).mean())*.85
STOP=T0+97*E;BACK=T0+101*E   # 32.54 and 33.81 s, both on the beat
M=np.zeros((n,2));a=int(STOP*SR);M[:a]=B[:a]*np.clip((STOP-t[:a])/.03,0,1)[:,None]
b=int(BACK*SR);s=int((T0+32*E)*SR);M[b:]=B[s:s+n-b]*(np.clip((t[b:]-BACK)/.004,0,1)*np.clip((n/SR-t[b:])/.5,0,1))[:,None]
x=V+M;x=np.tanh(x*1.05)/1.05;assert np.abs(x).max()<.95
w=wave.open('out/pr/mix.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes());w.close()
sp.run('ffmpeg -nostdin -y -v error -i out/pr/completo-v7-limpio.mp4 -i out/pr/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart out/pr/completo-v8-dembow.mp4',shell=True,check=True)
r=lambda q,a,b:round(20*np.log10(np.sqrt((q[int(a*SR):int(b*SR)]**2).mean())+1e-9),1)
for a,b in((0,1.5),(1.6,6.7),(6.7,10.6),(10.6,22.4),(22.4,28.4),(28.4,32.5),(32.6,33.7),(33.9,35)):print(a,b,'music',r(M,a,b),'dB, sounds',r(V,a,b))
print('peak',np.abs(x).max())
