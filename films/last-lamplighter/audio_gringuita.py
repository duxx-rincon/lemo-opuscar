# Puerto Rico film, the quick scene (3.9 s): two people walking, a nudge, whip, shades down, her steps. Voice and music come later. -> out/pr/scene1b.wav
src=open('audio_faro.py').read();a=src.index('for a,p in((.15');b=src.index('# far chatter')
exec(src[:a].replace('D=6.7;CUT=1.6','D=3.9;CUT=0').replace("out=.55*ss(CUT-.05,CUT+.15)+.45*ss(3.4,4.8)","out=.8+0*t"))
for a,p in((.9,-.5),(2.6,.5)):
    for k in range(3):tone(a+k*.13,3300+260*k,2700+420*k,.09,p,.03)
exec(src[b:src.index('# steps on the walk')])
def hit(at,lo,hi,dec,g,p=0.):put(nrm(band(nz(),lo,hi)*np.exp(-np.maximum(t-at,0)*dec)*(t>=at))*g,p)
for k in range(4):
    hit(.16+k*.5,150,1300,45,.09,-.2);hit(.36+k*.5,170,1500,45,.08,.25)
for a in(.52,.86):hit(a,120,900,40,.13,.1)
put(nrm(band(nz(),300,3200))*np.exp(-((t-1.72)/.075)**2)*.20)
for a,p in((2.95,-.25),(2.99,.3),(3.68,-.2)):hit(a,1800,6000,110,.06,p)
for a in(3.05,3.27,3.49,3.7):hit(a,180,1500,45,.08,-.5)
x=np.stack([L,R],1);x*=np.minimum(1,t/.02)[:,None]*np.minimum(1,(D-t)/.03)[:,None];x=np.tanh(x*1.6);x*=.5/np.abs(x).max()
w=wave.open('out/pr/scene1b.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes())
for a,b in((0,1.6),(1.6,1.9),(1.9,3.9)):print(a,b,'rms',round(float(np.sqrt((x[int(a*SR):int(b*SR)]**2).mean())),3))
