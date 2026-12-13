from PIL import Image, ImageDraw
INK=(34,34,34,255)
def dog(path):
    S=3; W,H=600,400
    im=Image.new("RGBA",(W*S,H*S),(0,0,0,0)); d=ImageDraw.Draw(im)
    def L(pts,w=14):
        p=[(x*S,y*S) for x,y in pts]
        d.line(p,fill=INK,width=w*S,joint="curve")
        for x,y in (p[0],p[-1]): d.ellipse([x-w*S/2,y-w*S/2,x+w*S/2,y+w*S/2],fill=INK)
    def E(x0,y0,x1,y1,w=14):
        d.ellipse([x0*S,y0*S,x1*S,y1*S],outline=INK,width=w*S)
    # body
    E(150,150,400,250)
    # legs (back and front, two each)
    L([(190,230),(180,330),(170,355)])
    L([(215,240),(225,330),(210,360)])
    L([(340,230),(350,330),(365,355)])
    L([(370,235),(385,330),(400,350)])
    # neck + head
    L([(385,175),(420,140)])
    E(400,90,500,175)
    # snout
    L([(490,118),(560,128),(560,150),(495,150)])
    d.ellipse([(548)*S,(118)*S,(566)*S,(132)*S],fill=INK)  # nose
    # ear (floppy)
    L([(440,100),(445,140),(470,165),(465,125)],w=12)
    # eye
    d.ellipse([465*S,118*S,478*S,131*S],fill=INK)
    # tail (wagging)
    L([(150,170),(110,120),(90,95)])
    # collar
    L([(395,165),(415,190)],w=10)
    im=im.resize((W,H),Image.LANCZOS)
    im.save(path)
def ball(path):
    S=4; s=120
    im=Image.new("RGBA",(s*S,s*S),(0,0,0,0)); d=ImageDraw.Draw(im)
    d.ellipse([8*S,8*S,(s-8)*S,(s-8)*S],fill=(214,40,40,255),outline=INK,width=6*S)
    d.arc([30*S,30*S,(s-30)*S,(s-30)*S],200,300,fill=(255,255,255,255),width=6*S)
    im.resize((s,s),Image.LANCZOS).save(path)
dog("/tmp/dogproj/art/dog.png"); ball("/tmp/dogproj/art/ball.png")
print("ok")
