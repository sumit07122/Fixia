"""usage: timeline.py   beats.json + vo/*.wav -> timeline.json, audio.wav (voice + sound effects). Needs numpy, soundfile.
Voice sets the clock: each beat lasts as long as its line plus "pad", so pictures always land on words."""
import soundfile as sf,numpy as np,json
B=json.load(open('beats.json'));SR=44100;t=0;T=[];tr=[];g=np.random.default_rng(4)
for b in B:
    a,sr=sf.read(f"vo/{b['id']}.wav");a=a if a.ndim==1 else a.mean(1);a=a[:int(b['trim']*sr)] if 'trim' in b else a;n=int(len(a)*SR/sr/b.get('pitch',1));a=np.interp(np.linspace(0,len(a)-1,n),np.arange(len(a)),a)
    z=np.where(abs(a)>.02*abs(a).max()/.5)[0];a=a[max(0,z[0]-900):z[-1]+2400]
    e=np.convolve(abs(a),np.ones(880)/880,'same')>.008;keep=np.ones(len(a),bool);r=0
    for j in range(len(a)):
        r=0 if e[j] else r+1
        if r>.16*SR:keep[j]=False      # no pause longer than 0.16 s
    a=a[keep];v=len(a)/SR;d=round((v+b.get('pad',.08))*30)/30;T.append(dict(id=b['id'],t=round(t,4),d=d,v=v,w=b['words'],sfx=b.get('sfx',[])));tr.append((t,a));t+=d
json.dump(T,open('timeline.json','w'),ensure_ascii=False)
vo=np.zeros(int((t+.1)*SR));fx=vo.copy()
def put(o,s,x,v=1):
    i=max(0,int(s*SR));x=x[:max(0,len(o)-i)];o[i:i+len(x)]+=x*v
for s,a in tr:put(vo,s+.06,a/max(.01,np.sqrt((a**2).mean()))*.13)
tt=lambda d:np.arange(int(d*SR))/SR;lp=lambda x,k:np.convolve(x,np.ones(k)/k,'same')
def whoosh():q=tt(.26);n=g.standard_normal(len(q));return .5*(lp(n,6)-lp(n,60))*np.sin(np.pi*q/.26)**2
def hit():q=tt(.4);return .45*(np.sin(2*np.pi*(150*np.exp(-q*18)+48)*q)*np.exp(-q*9)+lp(g.standard_normal(len(q)),4)*np.exp(-q*50)*.6)
def pop(f=640):q=tt(.1);return .22*np.sin(2*np.pi*np.cumsum(f*(1+q*9))/SR)*np.exp(-q*34)
def ding(f=1318):q=tt(.7);return .13*(np.sin(2*np.pi*f*q)+.5*np.sin(2*np.pi*f*2.01*q)+.25*np.sin(2*np.pi*f*3.02*q))*np.exp(-q*7)
def boing():q=tt(.4);return .12*np.sin(2*np.pi*np.cumsum(230+90*np.sin(q*42)*np.exp(-q*5))/SR)*np.exp(-q*7)
def coins():
    o=np.zeros(int(2*SR));[put(o,j*.07,ding(1900+(j*137)%500),.4) for j in range(16)];return o
def count():
    o=np.zeros(int(1.5*SR));[put(o,j*.07,pop(420+j*38),.6) for j in range(15)];return o
F=dict(hit=hit,pop=pop,ding=ding,boing=boing,coins=coins,count=count)
for i,x in enumerate(T):
    if i:put(fx,x['t']-.12,whoosh())
    for name,at in x['sfx']:put(fx,x['t']+at*x['v'],F[name]())     # at = fraction of the spoken line
sf.write('audio.wav',np.clip(vo+fx,-1,1),SR);print('total',round(t,2),'s;',[(x['id'],round(x['v'],2)) for x in T])
