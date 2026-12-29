# The narrator's own voice, at their request, for the two lines they did not record. Runs on this computer only (Chatterbox, MIT licence, onnx).
# python3 voice_copy.py <folder of the model> <recording .wav 24 kHz mono> <out folder> <line number> <seeds, 1,2,3>
import sys,wave
import numpy as np,onnxruntime as ort
from tokenizers import Tokenizer
D,REF,OUT,LN,SEEDS=sys.argv[1:6]
LINES=["In this town, there is no electricity.","They turn on their lights, and never ask where the power comes from.","Only one man in the city knew the truth."]
o=ort.SessionOptions();o.intra_op_num_threads=2;S={n:ort.InferenceSession(f'{D}/onnx/{n}.onnx',o,providers=['CPUExecutionProvider']) for n in('speech_encoder','embed_tokens','language_model','conditional_decoder')}
def rd(f):w=wave.open(f);assert w.getframerate()==24000;return np.frombuffer(w.readframes(10**9),'<i2').astype('f4')[None]/32768
enc=lambda x:S['speech_encoder'].run(None,{'audio_values':x})
cond,ptok,xv,feat=enc(rd(REF));T=Tokenizer.from_file(f'{D}/tokenizer.json');ids=np.array([T.encode(LINES[int(LN)]).ids],dtype=np.int64);print('ids',ids.shape,'speech' if 6561 in ids else 'no start token')
cos=lambda a,b:float((a*b).sum()/np.linalg.norm(a)/np.linalg.norm(b))
for seed in map(int,SEEDS.split(',')):
    r=np.random.default_rng(seed);temp=[.6,.75,.85][seed%3];ex=np.array([[.5,.6,.4][seed//3%3]],dtype=np.float32);out=[6561]
    e=S['embed_tokens'].run(None,{'input_ids':ids,'position_ids':np.where(ids>=6561,0,np.arange(ids.shape[1])[None]-1),'exaggeration':ex})[0];x=np.concatenate([cond,e],1)
    past={f'past_key_values.{l}.{k}':np.zeros((1,16,0,64),'f4') for l in range(30) for k in('key','value')};n=x.shape[1]
    for i in range(300):
        lo,*pr=S['language_model'].run(None,{'inputs_embeds':x,'attention_mask':np.ones((1,n),dtype=np.int64),**past});lo=lo[0,-1].astype('f8');u=np.unique(out);lo[u]=np.where(lo[u]<0,lo[u]*1.2,lo[u]/1.2)
        p=np.exp((lo-lo.max())/temp);p[p<.05]=0;p/=p.sum();k=int(r.choice(len(p),p=p))
        if k==6562:break
        out.append(k);past=dict(zip(past,pr));n+=1;x=S['embed_tokens'].run(None,{'input_ids':np.array([[k]],dtype=np.int64),'position_ids':np.array([[i+1]],dtype=np.int64),'exaggeration':ex})[0]
    w=S['conditional_decoder'].run(None,{'speech_tokens':np.concatenate([ptok,np.array([out[1:]],dtype=np.int64)],1),'speaker_embeddings':xv,'speaker_features':feat})[0].reshape(-1)
    f=wave.open(f'{OUT}/l{LN}_{seed}.wav','wb');f.setnchannels(1);f.setsampwidth(2);f.setframerate(24000);f.writeframes((np.clip(w,-1,1)*32767).astype('<i2').tobytes());f.close()
    print(LN,seed,'length',round(len(w)/24000,2),'same voice',round(cos(enc(w[None].astype('f4'))[2],xv),3),flush=True)
