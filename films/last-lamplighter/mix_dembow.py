# Puts the approved beat (beat_dembow.py, version c) low under the complete film: drums at 1.6 s, silence at "Yo soy de Rincon". The picture is copied as it is.
# The film ends with "Yo soy de Rincon" and half a second more.
import wave,numpy as np,subprocess as sp
SR=48000;E=.319;T0=5*E
def rd(p):return np.frombuffer(sp.run(f'ffmpeg -nostdin -v error -i {p} -ac 2 -ar {SR} -f f32le -',shell=True,capture_output=True,check=True).stdout,'<f4').reshape(-1,2).astype(float)
V=rd('out/pr/v9.wav');B=rd('out/pr/beat-c.wav');n=1003*SR//30;V=np.vstack([V,np.zeros((max(0,n-len(V)),2))])[:n];t=np.arange(n)/SR
B*=10**(-22.5/20)/10**(-.691/20)/np.sqrt((B[int(2*SR):int(32*SR)]**2).mean())*.85
STOP=T0+96*E   # 32.22 s, on the beat
M=np.zeros((n,2));a=int(STOP*SR);M[:a]=B[:a]*np.clip((STOP-t[:a])/.03,0,1)[:,None]
V*=np.clip((32.92-t)/.05,0,1)[:,None]
x=(V+M)*np.clip((n/SR-t)/.02,0,1)[:,None];x=np.tanh(x*1.05)/1.05;assert np.abs(x).max()<.95
w=wave.open('out/pr/mix.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes());w.close()
sp.run('ffmpeg -nostdin -y -v error -i out/pr/v12.mp4 -i out/pr/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart out/pr/completo-v12-dembow.mp4',shell=True,check=True)
r=lambda q,a,b:round(20*np.log10(np.sqrt((q[int(a*SR):int(b*SR)]**2).mean())+1e-9),1)
for a,b in((0,1.5),(1.6,6.2),(6.3,10),(10.2,21.9),(22,27.9),(28,32.1),(32.9,33.35)):print(a,b,'music',r(M,a,b),'dB, sounds',r(V,a,b))
print('peak',np.abs(x).max())
