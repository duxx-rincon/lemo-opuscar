# Puerto Rico film, scene 2 (11.8 s): people and sea, her steps, phone keys, whip, shutter. Voice and music come later. -> out/pr/scene2.wav
import re
src=open('audio_faro.py').read();a=src.index('for a,p in((.15');b=src.index('# far chatter')
head=src[:a].replace('D=6.7;CUT=1.6','D=11.8;CUT=0').replace("out=.55*ss(CUT-.05,CUT+.15)+.45*ss(3.4,4.8)","out=.8+0*t")
exec(head)
for a,p in((.6,-.6),(3.1,.5),(6.4,-.4),(8.2,.6)):
    for k in range(3):tone(a+k*.13,3300+260*k,2700+420*k,.09,p,.03)
exec(src[b:src.index('# steps on the walk')])
def hit(at,lo,hi,dec,g,p=0.):put(nrm(band(nz(),lo,hi)*np.exp(-np.maximum(t-at,0)*dec)*(t>=at))*g,p)
for a in(.08,.27,.43):hit(a,180,1500,45,.09,.4)
hit(1.35,500,2600,30,.05);hit(2.45,300,2400,45,.08);hit(3.05,400,2600,35,.04)
def dt(at,f,g,d=.15):e=np.clip((t-at)/.005,0,1)*np.clip((at+d-t)/.02,0,1);put(sum(np.sin(2*np.pi*q*t)for q in f)*e*g)
for a,h in((4.33,1209),(4.87,1336),(5.45,1209)):dt(a,(852,h),.05);hit(a,900,5000,120,.05)
put(nrm(band(nz(),300,3200))*np.exp(-((t-5.92)/.075)**2)*.20)
hit(9.25,500,2600,28,.05);hit(10.35,300,2400,40,.05)
hit(11.15,1500,8000,150,.34);hit(11.15,250,900,70,.16);hit(11.23,1800,9000,130,.26)   # shutter
x=np.stack([L,R],1);x*=np.minimum(1,t/.01)[:,None]*np.minimum(1,(D-t)/.05)[:,None];x=np.tanh(x*1.6);x*=.5/np.abs(x).max()
w=wave.open('out/pr/scene2.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes())
for a,b in((0,4),(4.3,5.6),(5.8,6.1),(11.1,11.3)):print(a,b,'rms',round(float(np.sqrt((x[int(a*SR):int(b*SR)]**2).mean())),3))
