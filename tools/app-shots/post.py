import sys,numpy as np
from PIL import Image
D=sys.argv[1]; O=sys.argv[2]; k=900/393
im=lambda n: Image.open(f'{D}/{n}.png').convert('RGB').crop((0,0,900,1805))
q=dict(quality=92,subsampling=0)
for n in ('chapters','mcq','leaderboard-1','leaderboard-2'): im(n).save(f'{O}/{n}.jpg',**q)
im('mcq-0').save(f'{O}/mcq-ask.jpg',**q)
im('exam-0').save(f'{O}/exam.jpg',**q)
top,bot=round(101.87571*k)+1,round(716.61493*k)-2; off=[0,393,696.70746]
H=round(off[-1]*k)+bot-top; L=Image.new('RGB',(900,H))
for i,o in enumerate(off):
    L.paste(im(f'exam-{i}').crop((0,top,900,bot)),(0,round(o*k)))
L.save(f'{O}/exam-list.jpg',**q); print('exam list top%',top/18.05,'height%',(bot-top)/18.05,'long',H, 'maxscroll%',round(off[-1]*k)/18.05)
for n in ('poster','playing'):
    b=np.asarray(im(f'video-{n}-0')).astype(float); w=np.asarray(im(f'video-{n}-255')).astype(float)
    a=1-(w-b).mean(2)/255; a=np.clip(a,0,1); c=np.where(a[...,None]>.004,b/np.maximum(a[...,None],.004),0)
    Image.fromarray(np.dstack([np.clip(c,0,255),a*255]).round().astype('uint8'),'RGBA').save(f'{O}/video-{n}.png',optimize=True)
