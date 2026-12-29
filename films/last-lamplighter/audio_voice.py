# The film fitted to the narrator's voice. Sounds first, on the picture edit: opening (0-6 s, with 4.2 s inside the lamp put in at 3.05 s and 2.6 s of freezing people at the end) + scene 1 from 2.3 s, + scenes 2 to 8, over the user's background music, which runs through the dance too.
# python3 audio_voice.py <music file> <voice recording> <dance song recording>   -> out/mix_voice.wav
import re,subprocess,sys,wave
import numpy as np
from timing import TOOK,VO,MAP,DUR as D2,film
SR=48000;CUT=2.3;IN=3.05;INS=4.2;FZS=2.6;S2=16.5;S3=22.5;S4=28.5;S5=34.5;S6=43.5;S7=52.0;S8=64.6;DUR=S8+8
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
N=int(DUR*SR);m=np.zeros((N,2));i_=int(IN*SR);w_=int(INS*SR);n=int((6+INS)*SR);z=fx('audio_in.py',[],'out/fx_in.wav')[:w_];X_=int(.03*SR);f_=np.linspace(1,0,X_)[:,None];m[:i_]+=a[:i_];m[i_:i_+X_]+=a[i_:i_+X_]*f_;m[i_:i_+len(z)]+=z*rms(a)/rms(z)*1.2;q_=a[i_:n-w_].copy();q_[:X_]*=1-f_;m[i_+w_:n]+=q_[:n-i_-w_];c=b[int(CUT*SR):];c=c[:int((S2-6-INS-FZS)*SR)];n2=n+int(FZS*SR);z=fx('audio_cold.py',[],'out/fx_cold.wav')[:n2-n];m[n:n+len(z)]+=z*rms(a)/rms(z)*1.1;m[n2:n2+len(c)]+=c
e=int(S2*SR);m[e:e+len(d)]+=d[:N-e]*rms(b)/rms(d)
e=int(S3*SR);m[e:e+len(f)]+=f[:N-e]*rms(b)/rms(f)
e=int(S4*SR);m[e:e+len(h)]+=h[:N-e]*rms(b)/rms(h)
e=int(S5*SR);m[e:e+len(g)]+=g[:N-e]*rms(b)/rms(g)
e=int(S6*SR);m[e:e+len(v)]+=v[:N-e]*rms(b)/rms(v)
e=int(S7*SR);y=y[:int((S8-S7)*SR)];m[e:e+len(y)]+=y*rms(b)/rms(y[:7*SR])
e=int(S8*SR);o=o[:N-e];m[e:e+len(o)]+=o*rms(b)/rms(o)
k=int(.02*SR)
for n in(n,n2):m[n-k:n]*=np.linspace(1,.5,k)[:,None];m[n:n+k]*=np.linspace(.5,1,k)[:,None]
# the sounds follow the pictures, which now follow the voice
N=int(D2*SR);T_=np.arange(N)/SR;A,B=np.array(MAP).T;p_=np.interp(T_,A,B)*SR;fxs=np.stack([np.interp(p_,np.arange(len(m)),m[:,c]) for c in(0,1)],1)
def load(f,o,ss='0',ch='2',af='anull'):subprocess.run(['ffmpeg','-v','error','-y','-ss',ss,'-i',f,'-vn','-af',af,'-ac',ch,'-ar',str(SR),o],check=True);return rd(o) if ch=='2' else np.frombuffer(wave.open(o).readframes(10**9),'<i2')/32768
u=load(sys.argv[1],'out/music_cut.wav','0.956')
LP=int(25.556875*SR);J=int(37.5*SR);X=int(.04*SR)   # the music repeats exactly every 25.557 s: carry on from one loop earlier
u=np.concatenate([u[:J],np.zeros((max(0,N-J),2))])[:N];h_=np.linspace(0,1,X)[:,None];keep=u[J-X:J].copy();u[J-X:J]=keep*(1-h_)+u[J-X-LP:J-LP]*h_
for q in range(J,N,LP):r=min(N,q+LP);u[q:r]=u[q-LP:r-LP]
# the voice, phrase by phrase where the film needs it
raw=load(sys.argv[2],'out/voice.wav',ch='1',af='highpass=f=75,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=1.5,deesser=i=0.25')
def piece(a,b,g):
    x=raw[int(a*SR):int(b*SR)].copy()*g;c=int(.004*SR);d=int(.03*SR) if (a,b,g)==TOOK[-1] else c;x[:c]*=np.linspace(0,1,c);x[-d:]*=np.linspace(1,0,d);return x
hw=piece(*TOOK[0]);c=int(.004*SR)
for t in TOOK[1:]:x=piece(*t);hw=np.concatenate([hw[:-c],hw[-c:]+x[:c],x[c:]])
raw=np.concatenate([raw,np.zeros(max(0,int(61.5*SR)-len(raw)))]);raw[int(60*SR):int(60*SR)+len(hw)]=hw
vo=np.zeros(N);k=int(.012*SR)
for a,b,o in VO:
    x=raw[int(a*SR):int(b*SR)].copy();x[:k]*=np.linspace(0,1,k);x[-3*k:]*=np.linspace(1,0,3*k);n_=int(o*SR);x=x[:N-n_];vo[n_:n_+len(x)]+=x
on=np.abs(vo)>.01;vo*=.16/rms(vo[on])
# music and sounds step back while the voice speaks, and come up for the dance
sp=np.zeros(N)
for a,b,o in VO:sp[max(0,int((o-.12)*SR)):int((o+b-a+.05)*SR)]=1
w_=int(.3*SR);cs=np.cumsum(np.concatenate([np.zeros(w_//2+1),sp,np.zeros(w_-w_//2-1)]));sp=((cs[w_:]-cs[:-w_])/w_)[:N];sp=np.pad(sp,(0,N-len(sp)))
# the dance has its own song: silence, the sung line, then the beat drops (10.67 s in the recording) on his first step (54.85 s).
# The song has 96.9 beats a minute and he dances at 95, so it plays 2 % slower, at the same pitch
DROP,STEP,R=10.67,54.85,95/96.9;g=load(sys.argv[3],'out/song.wav',str(DROP-.62),af=f'atempo={R:.5f}');n_=int((STEP-.62/R)*SR);g=g[:int((61.56-STEP+.62/R)*SR)];song=np.zeros((N,2));song[n_:n_+len(g)]=g
song*=np.interp(T_,[STEP-.62/R,STEP-.6/R,61.4,61.55],[0,1,1,0])[:,None];song*=.165/rms(g)
up=np.interp(T_,[52.6,53.2,53.7,54.2],[0,1,1,0]);off=1-np.interp(T_,[53.6,54.2,61.45,61.75],[0,1,1,0]);dn=np.interp(T_,[54.1,54.3,61.3,61.6],[0,1,1,0])
u=u/rms(u)*(.062-.018*sp+.03*up)[:,None]*off[:,None];fxs=fxs/rms(fxs)*(.06-.026*sp-.036*dn)[:,None]
q=lambda t:np.interp(t,B,A);u*=np.interp(T_,[q(69.3),q(69.8),q(69.96),q(69.99)],[1,.6,.6,0])[:,None]   # the ending: his music stops the moment he sees it
x=u+fxs+song+vo[:,None];x*=np.interp(T_,[0,.01,D2-.35,D2],[0,1,1,0])[:,None]
x=np.tanh(x*1.35)/1.35*1.35;x*=.84/np.abs(x).max()
w=wave.open('out/mix_voice.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes())
db=lambda v:round(20*np.log10(v),1);S_=sp>.98;print('while speaking: voice',db(rms(vo[S_])),'music',db(rms(u[S_])),'sounds',db(rms(fxs[S_])),'| dance: song',db(rms(song[int(55*SR):int(61*SR)])),'sounds',db(rms(fxs[int(55*SR):int(61*SR)])))
