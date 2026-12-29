# Joined sound: opening (0-6 s) + scene 1 from 2.3 s, + scenes 2 to 5, over the user's background music.
# python3 audio_join.py <music file>   -> out/mix_join.wav (36.7 s)
import re,subprocess,sys,wave
import numpy as np
SR=48000;CUT=2.3;S2=9.7;S3=15.7;S4=21.7;S5=27.7;DUR=S5+9
def fx(f,drop,out):
    s=[l for l in open(f).read().split('\n') if not any(d in l for d in drop)]
    s='\n'.join(s).replace("[0,.01,5.75,6],[0,1,1,0]","[0,.01,6],[0,1,1]").replace("[0,.01,8.75,9],[0,1,1,0]","[0,.01,9],[0,1,1]").replace(re.search(r"out/mix_\w+\.wav",'\n'.join(s))[0],out)
    exec(compile(s,f,'exec'),{});return rd(out)
rms=lambda x:np.sqrt((x**2).mean())
def rd(f):w=wave.open(f);return np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,2)/32768
a=fx('audio_c2.py',['music','mel(','sun sparkle','(36.7,55,73.4,87.3)','k=int((i*B','for i in range(10):'],'out/fx_a.wav')
b=fx('audio_c1.py',['add(drone','add(pad(','# music-box rise'],'out/fx_b.wav')
d=fx('audio_s2.py',[],'out/fx_d.wav')
f=fx('audio_s3.py',[],'out/fx_f.wav')
h=fx('audio_s4.py',[],'out/fx_h.wav')
g=fx('audio_s5b.py',[],'out/fx_g.wav')
N=int(DUR*SR);m=np.zeros((N,2));n=int(6*SR);m[:n]+=a[:n];c=b[int(CUT*SR):];c=c[:int((S2-6)*SR)];m[n:n+len(c)]+=c
e=int(S2*SR);m[e:e+len(d)]+=d[:N-e]*rms(b)/rms(d)
e=int(S3*SR);m[e:e+len(f)]+=f[:N-e]*rms(b)/rms(f)
e=int(S4*SR);m[e:e+len(h)]+=h[:N-e]*rms(b)/rms(h)
e=int(S5*SR);m[e:e+len(g)]+=g[:N-e]*rms(b)/rms(g)
k=int(.02*SR);m[n-k:n]*=np.linspace(1,.5,k)[:,None];m[n:n+k]*=np.linspace(.5,1,k)[:,None]
subprocess.run(['ffmpeg','-v','error','-y','-ss','0.956','-i',sys.argv[1],'-t',str(DUR),'-vn','-ac','2','-ar',str(SR),'out/music_cut.wav'],check=True)
u=rd('out/music_cut.wav')[:N];u=np.pad(u,((0,N-len(u)),(0,0)))
u=u*(.125/rms(u));m=m*(.085/rms(m))
x=u+m;x*=np.interp(np.arange(N)/SR,[0,.01,DUR-.35,DUR],[0,1,1,0])[:,None]
x=np.tanh(x*1.25);x*=.63/max(np.abs(x).max(),.01)
w=wave.open('out/mix_join.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes())
db=lambda v:20*np.log10(v);print('music dB',round(db(rms(u)),1),'fx dB',round(db(rms(m)),1));
