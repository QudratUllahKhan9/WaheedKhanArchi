from PIL import Image, ImageEnhance
OUT='/home/user/zain-zayan/public/frames'
W,H=1600,900
SRC=['n-margalla.jpg','n-bluearea.jpg','i3.jpg','n-hunza.jpg','n-saidpur.jpg']
N=32; FADE=4
imgs=[]
for s in SRC:
    im=Image.open('/home/user/zain-zayan/public/img/'+s).convert('RGB')
    bw,bh=int(W*1.16),int(H*1.16)
    ir=im.width/im.height; br=bw/bh
    if ir>br: nh=bh; nw=int(bh*ir)
    else: nw=bw; nh=int(bw/ir)
    im=im.resize((nw,nh),Image.LANCZOS)
    l=(nw-bw)//2; t=(nh-bh)//2
    imgs.append(im.crop((l,t,l+bw,t+bh)))
print('prepped',len(imgs))

def render(seg,local):
    base=imgs[seg]; bw,bh=base.size
    p=local/(N-1)
    z=1.0+0.07*(p if seg%2==0 else 1-p)
    cw,ch=int(W*z),int(H*z)
    cx=bw/2+(20 if seg%2==0 else -20)*p
    cy=bh/2+(12 if seg%2 else -12)*p
    l=int(min(max(0,cx-cw/2),bw-cw)); t=int(min(max(0,cy-ch/2),bh-ch))
    return base.crop((l,t,l+cw,t+ch)).resize((W,H),Image.BILINEAR)

n=0
for seg in range(len(imgs)):
    prev=render(seg-1,N-1) if seg>0 else None
    for local in range(N):
        cur=render(seg,local)
        if local<FADE and prev is not None:
            cur=Image.blend(prev,cur,local/FADE)
        cur=ImageEnhance.Contrast(cur).enhance(1.02)
        cur.save(f'{OUT}/f_{seg*N+local+1:03d}.webp','WEBP',quality=72,method=4)
        n+=1
print('TOTAL_FRAMES',n)
