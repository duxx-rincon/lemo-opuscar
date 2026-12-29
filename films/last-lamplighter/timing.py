# Fits the film to the narrator's voice. python3 timing.py -> timeline.json (frames, captions) ; audio_voice.py uses VO and MAP too
import json
# "he took it" is made of the narrator's own words: (start, end, loudness) in the recording; it is kept at 60 s, after the recording ends
TOOK=[(5.045,5.176,1),(23.985,24.2,.8),(36.988,37.29,1.5)]
# phrases of the recording: (start, end in the recording, where they start in the film)
VO=[(.1,1.0,.1),(1.36,2.35,1.3),(2.76,4.42,2.8),(5.01,6.3,4.9),(6.55,7.4,6.36),(7.97,9.15,7.45),(9.81,10.45,8.9),(60,60.64,9.9),(12.1,12.95,10.95),(13.28,14.6,12.1),(14.96,18.05,13.75),
(18.56,21.1,17.6),(21.54,23.1,20.45),(23.71,24.78,23.25),(24.97,25.55,24.5),(26.03,27.2,25.6),(27.28,28.5,26.98),(28.89,30.05,28.45),(30.23,31.72,29.95),(32.06,33.2,32.08),
(33.76,34.4,33.7),(34.66,36.05,34.85),(36.52,37.25,36.92),(37.75,38.2,38.0),(38.74,39.6,39.05),(39.98,40.7,40.4),(41.4,42.1,41.8),(42.68,44.1,43.0),(44.56,45.15,44.55),(45.52,46.8,45.55),(47.12,48.95,46.95),
(49.13,50.62,49.35),(50.69,51.45,51.12),(51.73,52.38,52.26),(52.38,54.05,61.6),(54.49,55.3,64.0),(56.51,57.4,65.9)]
# (film time, time in the picture edit of 72.6 s): the cuts and the moments that matter
MAP=[(0,0),(2.95,3.05),(7.35,7.25),(9.1,8.92),(9.55,9.32),(10.6,10.2),(12.05,11.5),(13.6,12.8),(14.65,13.7),(15.65,14.7),(16.46,15.52),(17.5,16.5),
(18.3,17.3),(18.95,17.96),(20.35,19.36),(21.7,20.8),(23.2,22.5),(24.5,24.0),(25.65,25.3),(26.95,26.8),(28.4,28.5),(29.9,30.2),(31.0,31.45),(32.05,32.7),(33.6,34.5),
(34.8,35.85),(35.4,36.5),(36.3,37.6),(37.2,38.64),(37.65,39.12),(38.6,39.95),(39.45,40.92),(39.98,41.5),(41.7,43.5),(43.0,45.0),(44.5,46.7),(45.5,47.8),(46.9,49.25),(49.3,52.0),
(50.5,53.35),(51.4,54.4),(52.3,55.45),(54.85,58.0),(61.45,64.6),(63.5,66.75),(65.0,68.6),(66.3,69.95),(68.7,72.6)]
# captions: (words, when they are said in the recording)
CAP=[('in this',.12),('town',.48),('inside',1.41),('the lamp',1.76),("there's a",2.81),('creature',3.2),('that',3.44),('lights it up',3.7),('he can take',5.06),('everything',5.62),('except light',6.6),('but nobody',8.02),('knows',8.5),('about it',8.76),('and today',9.86),('he took it',60.02),('without',12.15),('its light',12.4),('everyone',13.33),('will freeze',13.68),
('and only',15.01),('one man',15.4),('in the city',15.98),('still knew',16.42),('how to',17.1),('light a',17.42),('lamp!',17.72),('every night',18.61),('he lit',19.35),('ten thousand',19.75),('lamps',20.6),('nobody',21.59),('ever',22.0),('learned',22.32),('his name',22.6),('so he took',23.76),('his hammer',24.16),('and climbed',25.02),('nine hundred',26.08),('steps',26.6),('straight into',27.33),('the cold',27.98),
('the wind',28.94),('tore at him',29.24),('the steps',30.28),('broke',30.66),('behind him',30.98),('he did not',32.11),('look down',32.64),('at the top',33.81),('he looked',34.71),('the sun',35.0),('in the eye',35.42),('and he',36.57),('hit it',36.8),('nothing',37.8),('he hit it',38.79),('harder',39.14),('still',40.03),('nothing',40.32),('he sat down',41.45),('then one',42.73),('little light',43.17),('came on',43.64),('then another',44.61),('then',45.57),('ten thousand',45.8),
('everybody',47.17),('in the city',47.72),('came',48.02),('to help him',48.26),('so he',49.18),('tried',49.38),('one more time',49.64),('with their light',50.74),('bam!',51.75),('the whole',52.42),('city',52.82),('woke up',53.12),('gold',53.6),("what's",54.54),('your name?',54.72),('then',56.56),('he saw',56.76)]
def film(r):                       # time in the recording -> time in the film
    a,b,o=[v for v in VO if v[0]-.06<=r<v[1]+.05][-1];return o+max(r,a)-a
def pic(T):                        # time in the film -> time in the picture edit
    for (a,p),(b,q) in zip(MAP,MAP[1:]):
        if T<=b:return p+(T-a)/(b-a)*(q-p)
    return MAP[-1][1]
SC=[(0,'clean4',0),(14.7,'clean3',4.2),(16.5,'scene2',0),(22.5,'scene3',0),(28.5,'scene4',0),(34.5,'scene5b',0),(43.5,'scene6',0),(52.0,'scene7',0),(64.6,'scene8',0)]
def loc(p):o,n,s=[x for x in SC if p>=x[0]-1e-6][-1];return n,p-o+s
DUR=MAP[-1][0]
if __name__=='__main__':
    for (a,p),(b,q) in zip(MAP,MAP[1:]):
        r=(q-p)/(b-a)
        if not .8<r<1.27:print('speed',a,round(r,2))
    C=[]
    for i,(w,r) in enumerate(CAP):
        s=film(r);v=[v for v in VO if v[0]-.06<=r<v[1]+.05][-1];e=v[2]+v[1]-v[0]+.12
        if w=='he took it':e=10.58     # gone before the cut
        if i+1<len(CAP):e=min(e,film(CAP[i+1][1]))
        C.append([s,e,w])
    s,e,_=C[-1];C[-1][1]=66.6;C+=[[66.6,67.0,'he saw.'],[67.0,67.4,'he saw..'],[67.4,99,'he saw...']]
    P={}
    for s,e,w in C:
        n,a=loc(pic(s));m,b=loc(pic(min(e,DUR)));b=99 if e>90 else b if m==n else a+(pic(e)-pic(s))
        P.setdefault(n,[]).append([round(a,3),round(b,3),w])
        if e-s<.17:print('short caption',w,round(e-s,2))
        if m!=n:                       # the words go on over a cut
            o=[x for x in SC if x[1]==m][0];P.setdefault(m,[]).append([o[2]-.3,round(loc(pic(e))[1],3),w])
    F=[]
    for i in range(round(DUR*30)):n,t=loc(pic(i/30+1e-4));F.append([n,round(t,5)])
    json.dump({'caps':P,'frames':F},open('timeline.json','w'));print(len(F),'frames',DUR,'s')
