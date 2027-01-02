# Puerto Rico film, scenes 4 (6 s) and 5 (7 s) at the little bar: sea and birds, steps on sand, glasses, the freeze. Voices and music come later. -> out/pr/scene4.wav, scene5.wav
src=open('audio_faro.py').read();a=src.index('for a,p in((.15');b=src.index('# far chatter')
def scene(n):
    g={}
    dur=6. if n==4 else 7.
    exec(src[:a].replace('D=6.7;CUT=1.6',f'D={dur};CUT=0').replace("out=.55*ss(CUT-.05,CUT+.15)+.45*ss(3.4,4.8)","out=.85+0*t"),g)
    exec(src[b:src.index('# steps on the walk')],g)
    np,t,put,nrm,band,nz,tone,SR=[g[k] for k in('np','t','put','nrm','band','nz','tone','SR')]
    def hit(at,lo,hi,dec,v,p=0.):put(nrm(band(nz(),lo,hi)*np.exp(-np.maximum(t-at,0)*dec)*(t>=at))*v,p)
    def glass(at,p,v=.05):
        for f in(2950,4630,6210):put(np.sin(2*np.pi*f*(t-at))*np.exp(-np.maximum(t-at,0)*16)*(t>=at)*v,p)
    def sand(at,p,v=.09):hit(at,350,2600,34,v,p)
    if n==4:
        for k in range(4):sand(.18+k*.55,-.25);sand(.42+k*.55,.25)
        for k in range(3):sand(5.1+k*.28,.3,.06)
        for x,p in((1.2,.6),(3.1,.5),(4.7,-.4),(5.5,.5)):glass(x,p,.035)
        hit(2.52,300,3000,26,.08,.2)   # the arm goes up
        hit(4.6,900,5000,40,.07,.3)    # he fixes his shades
    else:
        hit(.06,120,900,30,.14,-.3)    # elbow on the counter
        glass(.9,.5,.03);glass(3.9,-.4,.03)
        hit(2.36,120,800,28,.13,-.3);glass(2.38,-.3,.05) # she puts the glass down and turns
        put(nrm(band(nz(),300,3200))*np.exp(-((t-2.35)/.07)**2)*.13)
        f=np.where(t<4.9,196,147);ph=np.cumsum(f*(1+.012*np.sin(2*np.pi*6*t))/SR)*2*np.pi # the freeze: two low notes going down
        e=(t>=4.6)*np.exp(-np.maximum(t-4.6,0)*6)+(t>=4.9)*np.exp(-np.maximum(t-4.9,0)*4)
        put((np.sin(ph)+.35*np.sin(2*ph)+.15*np.sin(3*ph))*np.clip(e,0,1)*.16)
        for k in range(4):sand(5.4+k*.42,.05,.10)
    x=np.stack([g['L'],g['R']],1);x*=np.minimum(1,t/.02)[:,None]*np.minimum(1,(dur-t)/(.03 if n==4 else .25))[:,None];x=np.tanh(x*1.6);x*=.5/np.abs(x).max()
    w=g['wave'].open(f'out/pr/scene{n}.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes())
    print(n,len(x)/SR,[round(float(np.sqrt((x[i*SR:(i+1)*SR]**2).mean())),3) for i in range(int(dur))])
scene(4);scene(5)
