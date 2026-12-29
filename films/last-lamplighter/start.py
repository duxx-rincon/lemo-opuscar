# The new opening. "In this town there is no electricity": python3 start.py -> start.json (captions). Times in seconds of the opening.
# VS: (start, end in the narrator's recording, where it is said here). The lines without a recording yet are captions only.
import json
D=20.7
VS=[(.1,1.0,.1),(7.97,9.15,3.0),(1.36,2.35,11.4),(2.76,4.42,12.65),(9.81,10.45,15.0),(60,60.64,15.85),(12.1,12.95,17.3),(13.28,14.6,18.5)]
R=[('in this',.12),('town',.48),('but nobody',8.02),('knows',8.5),('about it',8.76),('inside',1.41),('the lamp',1.76),("there's a",2.81),('creature',3.2),('that',3.44),('lights it up',3.7),('and today',9.86),('he took it',60.02),('without',12.15),('its light',12.4),('everyone',13.33),('will freeze',13.68)]
NEW=[(1.12,1.68,'there is no'),(1.68,2.8,'electricity'),(4.7,5.28,'they turn on'),(5.28,6.1,'their lights'),(6.3,7.0,'and never ask'),(7.0,7.3,'where the'),(7.3,7.66,'power'),(7.66,8.55,'comes from'),(8.95,9.67,'only one man'),(9.67,10.12,'in the city'),(10.12,10.32,'knew'),(10.32,11.02,'the truth')]
def caps():
    C=[]
    for w,r in R:
        a,b,o=[v for v in VS if v[0]-.06<=r<v[1]][0];C.append([o+max(0,r-a),o+b-a+.14,w])
    C=sorted(C+[list(c) for c in NEW])
    for c,n in zip(C,C[1:]):c[1]=min(c[1],n[0])
    return [[round(a,3),round(b,3),w] for a,b,w in C]
if __name__=='__main__':json.dump(caps(),open('start.json','w'));print(caps())
