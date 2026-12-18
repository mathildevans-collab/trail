from PIL import Image
import glob,os,sys
OUT='/home/claude/trail/img3d/'
ids=sorted(set(os.path.basename(f)[:-6] for f in glob.glob('out/f/*-a.png')))
n=0
for id in ids:
  for g in 'fm':
    ims=[Image.open('out/%s/%s-%s.png'%(g,id,ab)).convert('RGBA') for ab in 'ab']
    bb=None
    for im in ims:
        b=im.getchannel('A').point(lambda v:255 if v>24 else 0).getbbox()
        if b: bb=b if bb is None else (min(bb[0],b[0]),min(bb[1],b[1]),max(bb[2],b[2]),max(bb[3],b[3]))
    W,H=ims[0].size
    x0,y0,x1,y1=bb; w=x1-x0;h=y1-y0;pad=0.07
    w2=w*(1+2*pad);h2=h*(1+2*pad)
    if w2/h2<4/3: w2=h2*4/3
    else: h2=w2*3/4
    cx=(x0+x1)/2;cy=(y0+y1)/2
    box=(cx-w2/2,cy-h2/2,cx+w2/2,cy+h2/2)
    for ab,im in zip('ab',ims):
        c=im.crop(tuple(int(round(v)) for v in box)).resize((416,312),Image.LANCZOS)
        c.save(OUT+'%s/%s-%s.webp'%(g,id,ab),'WEBP',quality=80,method=2);n+=1
print(n)
