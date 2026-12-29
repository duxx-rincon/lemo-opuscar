# Joined sound: opening (0-6 s) + scene 1 from 2.3 s, + scenes 2 to 8, over the user's background music, which runs through the dance too.
# python3 audio_join.py <music file>   -> out/mix_join.wav (65.8 s)
import re,subprocess,sys,wave
import numpy as np
SR=48000;CUT=2.3;S2=9.7;S3=15.7;S4=21.7;S5=27.7;S6=36.7;S7=45.2;S8=57.8;DUR=S8+8
def fx(f,drop,out):
    s=[l for l in open(f).read().split('\n') if not any(d in l for d in drop)]
    s='\n'.join(s).replace("[0,.01,5.75,6],[0,1,1,0]","[0,.01,6],[0,1,1]").replace("[0,.01,8.75,9],[0,1,1,0]","[0,.01,9],[0,1,1]").replace("[0,.01,12.3,12.6],[0,1,1,0]","[0,.01,13],[0,1,1]").replace("[0,.01,8.25,8.5],[0,1,1,0]","[0,.01,9],[0,1,1]").replace(re.search(r"out/mix_\w+\.wav",'\n'.join(s))[0],out)
    exec(compile(s,f,'exec'),{});return rd(out)
rms=lambda x:np.sqrt((x**2).mean())
def rd(f):w=wave.open(f);return np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,2)/32768
a=fx('audio_c2.py',['music','mel(','sun sparkle','(36.7,55,73.4,87.3)','k=int((i*B','for i in range(10):'],'out/fx_a.wav')
b=fx('audio_c1.py',['add(drone','add(pad(','# music-box rise','# crowd hops','# faint: slide whistle','3.02,.9'],'out/fx_b.wav')
d=fx('audio_s2.py',[],'out/fx_d.wav')
f=fx('audio_s3.py',[],'out/fx_f.wav')
h=fx('audio_s4.py',[],'out/fx_h.wav')
g=fx('audio_s5b.py',[],'out/fx_g.wav')
v=fx('audio_s6.py',[],'out/fx_v.wav')
y=fx('audio_s7.py',[],'out/fx_y.wav')
o=fx('audio_s8.py',[],'out/fx_o.wav')
N=int(DUR*SR);m=np.zeros((N,2));n=int(6*SR);m[:n]+=a[:n];c=b[int(CUT*SR):];c=c[:int((S2-6)*SR)];m[n:n+len(c)]+=c
e=int(S2*SR);m[e:e+len(d)]+=d[:N-e]*rms(b)/rms(d)
e=int(S3*SR);m[e:e+len(f)]+=f[:N-e]*rms(b)/rms(f)
e=int(S4*SR);m[e:e+len(h)]+=h[:N-e]*rms(b)/rms(h)
e=int(S5*SR);m[e:e+len(g)]+=g[:N-e]*rms(b)/rms(g)
e=int(S6*SR);m[e:e+len(v)]+=v[:N-e]*rms(b)/rms(v)
e=int(S7*SR);y=y[:int((S8-S7)*SR)];m[e:e+len(y)]+=y*rms(b)/rms(y[:7*SR])
e=int(S8*SR);o=o[:N-e];m[e:e+len(o)]+=o*rms(b)/rms(o)
k=int(.02*SR);m[n-k:n]*=np.linspace(1,.5,k)[:,None];m[n:n+k]*=np.linspace(.5,1,k)[:,None]
subprocess.run(['ffmpeg','-v','error','-y','-ss','0.956','-i',sys.argv[1],'-t',str(DUR),'-vn','-ac','2','-ar',str(SR),'out/music_cut.wav'],check=True)
u=rd('out/music_cut.wav')[:N]
LP=int(25.556875*SR);J=int(37.5*SR);X=int(.04*SR)   # the music repeats exactly every 25.557 s: carry on from one loop earlier
if N>J:u=np.concatenate([u[:J],np.zeros((N-J,2))]);h_=np.linspace(0,1,X)[:,None];keep=u[J-X:J].copy();u[J-X:J]=keep*(1-h_)+u[J-X-LP:J-LP]*h_
for p_ in range(J,N,LP):q_=min(N,p_+LP);u[p_:q_]=u[p_-LP:q_-LP]
u=u*(.125/rms(u));m=m*(.085/rms(m))
# the ending: his music stops the moment he sees it
T_=np.arange(N)/SR;u*=np.interp(T_,[S8+4.7,S8+5.2,S8+5.36,S8+5.39],[1,.6,.6,0])[:,None]
x=u+m;x*=np.interp(np.arange(N)/SR,[0,.01,DUR-.35,DUR],[0,1,1,0])[:,None]
x=np.tanh(x*1.25);x*=.63/max(np.abs(x).max(),.01)
w=wave.open('out/mix_join.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes())
db=lambda v:20*np.log10(v);print('music dB',round(db(rms(u)),1),'fx dB',round(db(rms(m)),1));
