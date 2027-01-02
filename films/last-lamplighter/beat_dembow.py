# The user's melody (out/pr/song2.wav, not in the repository), cleaned, looped on the beat, with a synthesized dembow and bass under it. 35.4 s, same length as the film; the drums come in at 1.6 s. Two versions: a (soft), b (stronger drums).
import wave,subprocess as sp,numpy as np
SR=48000;E=.319;BAR=8*E;D=35.4;N=int(SR*D);rs=np.random.RandomState(7)
sp.run('ffmpeg -nostdin -y -v error -i out/pr/song2.wav -af "highpass=f=110,afftdn=nr=14:nf=-42:tn=1,lowpass=f=5200" out/pr/song2c.wav',shell=True,check=True)
w=wave.open('out/pr/song2c.wav');S=np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,2)/32768
# melody: starts at its eighth note 25, goes on to 38, which is the same as 6, and round again
on=lambda k:.048+k*E  # the cleaning filter delays it by 25 ms, and the notes start softly
M=np.zeros((N+SR,2));xf=int(.012*SR)
def lay(k0,k1,at):
    a=int(on(k0)*SR)-xf;b=int(on(k1)*SR);s=S[a:b].copy();r=np.linspace(0,1,xf)[:,None];s[:xf]*=np.sqrt(r);s[-xf:]*=np.sqrt(r[::-1]);i=int(at*SR)-xf
    if i<0:s=s[-i:];i=0
    s=s[:len(M)-i];M[i:i+len(s)]+=s
lay(25,38,0);at=13*E
while at<D:lay(6,38,at);at+=32*E
M=M[:N];T0=5*E  # first bar line = 1.595 s
def band(x,a,b):X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);X*=1/(1+(a/np.maximum(f,1))**4)/(1+(f/b)**4);return np.fft.irfft(X,len(x))
def one(d):return np.arange(int(d*SR))/SR
def kick():u=one(.32);f=46+95*np.exp(-u*38);return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-u*11)+.25*band(rs.randn(len(u)),900,4500)*np.exp(-u*260)
def snare(p=1.):u=one(.2);n=band(rs.randn(len(u)),1100,7000);n/=n.std()*3;return (.62*n*np.exp(-u*30)+.55*np.sin(2*np.pi*np.cumsum(185*p+120*np.exp(-u*60))/SR)*np.exp(-u*24))*np.minimum(1,u/.001)
def hat():u=one(.06);n=band(rs.randn(len(u)),6000,12000);return n/n.std()/3*np.exp(-u*75)
def shk():u=one(.10);n=band(rs.randn(len(u)),3800,9000);return n/n.std()/3*np.sin(np.pi*np.minimum(1,u/.1))**2
def mk(dr,hi,pia):
    K=np.zeros(N);L=np.zeros(N);R=np.zeros(N);B=np.zeros(N);duck=np.ones(N)
    def put(x,at,g,p=0.):
        i=int(at*SR)
        if i>=N-50:return
        x=x[:N-i]*g;L[i:i+len(x)]+=x*np.sqrt((1-p)/2)*1.414;R[i:i+len(x)]+=x*np.sqrt((1+p)/2)*1.414
    roots=[37.52,37.52,34.52,33.52]   # the recording sits half a semitone high: the bass is tuned to it
    nb=int(np.ceil((D-T0)/BAR))
    for b in range(min(nb,13)):
        t0=T0+b*BAR;s=E/2;last=b==12;brk=b==7   # bar 8 breathes, bar 13 is the ending
        if last:put(kick(),t0,.55*dr);put(snare(),t0,.35*dr)
        else:
            for q in(0,4,8,12):
                if brk and q>=8:continue
                put(kick(),t0+q*s,.55*dr);i=int((t0+q*s)*SR);u=one(.22);k=min(len(u),N-i);duck[i:i+k]=np.minimum(duck[i:i+k],1-.28*np.exp(-u[:k]*16))
            for j,q in enumerate((3,6,11,14)):put(snare([1,1.06][j%2]),t0+q*s,(.34 if j%2 else .30)*dr,.08)
            if brk:
                for j,q in enumerate((12,13,15)):put(snare(1.2-.1*j),t0+q*s,(.18+.05*j)*dr,-.2+.2*j)
            if b>=4:
                for q in range(0,16,2):put(hat(),t0+q*s,(.07 if q%4 else .045)*hi,.35)
            if b>=8:
                for q in range(16):put(shk(),t0+q*s-.03,(.05 if q%4==2 else .025)*hi,-.4)
        # bass: long note, then the push of the dembow
        f=440*2**((roots[b%4]-69)/12)
        for q,d in((0,2.6),(3,2.6),(6,1.8),(8,2.6),(11,2.6),(14,1.8)) if not last else((0,10),):
            i=int((t0+q*s)*SR);u=one(d*s)
            if i>=N-50:continue
            x=np.sin(2*np.pi*f*u)+.42*np.sin(4*np.pi*f*u)+.16*np.sin(6*np.pi*f*u);x*=np.minimum(1,u/.006)*np.minimum(1,(d*s-u)/.03)*np.exp(-u*(1.2 if last else 2.2));x=x[:N-i];B[i:i+len(x)]+=x*.13
    t=np.arange(N)/SR;x=M*pia*duck[:,None]+np.stack([L+B*duck,R+B*duck],1)
    x*=np.minimum(1,t/.02)[:,None]*np.clip((D-t)/1.6,0,1)[:,None]**1.3
    return np.tanh(x*1.1)/1.1,L
for n,dr,hi,pia in(('c',1.2,1.1,.46),):   # a-suave was .72,.8,.72 and b-dembow 1.2,1.1,.72; c: the user asked for less piano
    x,L=mk(dr,hi,pia);f=f'out/pr/beat-{n}'
    w=wave.open(f+'.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x/max(1,np.abs(x).max())*32000).astype('<i2').tobytes());w.close()
    sp.run(f'ffmpeg -nostdin -y -v error -i {f}.wav -af loudnorm=I=-20:TP=-3:LRA=9 -ar 48000 -b:a 192k {f}.mp3',shell=True,check=True)
    print(n,'melody',round(float(M.std()),3),'drums',round(float(L.std()),3),sp.run(f'ffmpeg -nostdin -i {f}.mp3 -af ebur128=peak=true:framelog=quiet -f null - 2>&1 | grep -E "I:|Peak:|Duration"',shell=True,capture_output=True,text=True).stdout.split('\n'))
