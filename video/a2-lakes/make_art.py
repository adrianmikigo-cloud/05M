from PIL import Image, ImageDraw, ImageFilter
import math

W, H = 1280, 720
OUT = "/tmp/a2proj/art/"
INK = (40, 52, 60, 255)


def grad(top, bottom, h=H):
    im = Image.new("RGBA", (W, h))
    d = ImageDraw.Draw(im)
    for y in range(h):
        t = y / max(1, h - 1)
        c = tuple(int(top[i] + (bottom[i] - top[i]) * t) for i in range(3)) + (255,)
        d.line([(0, y), (W, y)], fill=c)
    return im


def mountains(d, base, color, peaks, snow=False):
    pts = [(0, base)]
    for x, y in peaks:
        pts.append((x, y))
    pts += [(W, base), (W, H), (0, H)]
    d.polygon(pts, fill=color)
    if snow:
        for x, y in peaks:
            d.polygon([(x - 45, y + 60), (x, y), (x + 45, y + 60), (x + 20, y + 50), (x, y + 75), (x - 20, y + 50)],
                      fill=(250, 250, 255, 255))


def lake_lines(d, y0, color):
    for y in range(y0, H, 14):
        for x in range(0, W, 120):
            d.line([(x + (y % 28), y), (x + 60 + (y % 28), y)], fill=color, width=3)


def bg_lake():
    im = grad((255, 178, 150), (120, 190, 220), 460)
    im2 = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    im2.paste(im, (0, 0))
    d = ImageDraw.Draw(im2)
    mountains(d, 330, (110, 130, 170, 255), [(180, 170), (400, 260), (640, 150), (900, 250), (1120, 180)])
    mountains(d, 380, (80, 110, 140, 255), [(60, 300), (300, 330), (760, 300), (1000, 340), (1280, 290)])
    d.rectangle([0, 390, W, H], fill=(70, 150, 170, 255))
    lake_lines(d, 420, (120, 200, 210, 255))
    d.ellipse([-100, 600, 1400, 900], fill=(60, 140, 90, 255))
    im2.save(OUT + "bg_lake.png")


def bg_river():
    im = grad((170, 220, 255), (210, 240, 200), H)
    d = ImageDraw.Draw(im)
    d.polygon([(0, 260), (1280, 200), (1280, 720), (0, 720)], fill=(120, 185, 90, 255))
    d.polygon([(0, 330), (1280, 300), (1280, 400), (0, 420)], fill=(90, 160, 80, 255))
    # winding river
    pts = []
    for i in range(0, 13):
        x = i * 110
        y = 420 + 90 * math.sin(i * 0.9)
        pts.append((x, y))
    right = [(x, y + 60) for x, y in reversed(pts)]
    d.polygon(pts + right, fill=(80, 170, 220, 255))
    d.line(pts, fill=(255, 255, 255, 255), width=4)
    im.save(OUT + "bg_river.png")


def bg_mountains():
    im = grad((150, 200, 240), (250, 240, 215), H)
    d = ImageDraw.Draw(im)
    mountains(d, 360, (90, 110, 150, 255), [(150, 150), (420, 250), (650, 90), (880, 230), (1130, 120)], snow=True)
    mountains(d, 470, (60, 100, 90, 255), [(0, 400), (250, 330), (520, 430), (800, 340), (1080, 420), (1280, 360)])
    d.rectangle([0, 520, W, H], fill=(110, 170, 100, 255))
    im.save(OUT + "bg_mountains.png")


def bg_forest():
    im = grad((255, 230, 190), (150, 205, 220), 440)
    d = ImageDraw.Draw(im)
    d.rectangle([0, 380, W, 440], fill=(90, 120, 140, 255))
    im2 = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    im2.paste(im, (0, 0))
    d = ImageDraw.Draw(im2)
    d.rectangle([0, 440, W, H], fill=(60, 130, 150, 255))
    lake_lines(d, 470, (110, 190, 200, 255))
    for x, h in [(60, 300), (180, 260), (1060, 280), (1180, 320), (1250, 250)]:
        d.polygon([(x, 440 - h), (x - 70, 440), (x + 70, 440)], fill=(40, 100, 70, 255))
        d.rectangle([x - 8, 440, x + 8, 480], fill=(90, 60, 40, 255))
    im2.save(OUT + "bg_forest.png")


def bg_sunset():
    im = grad((255, 150, 90), (255, 220, 150), H)
    d = ImageDraw.Draw(im)
    mountains(d, 420, (150, 90, 110, 255), [(120, 330), (420, 380), (700, 300), (980, 390), (1280, 340)])
    d.rectangle([0, 480, W, H], fill=(70, 120, 110, 255))
    im.save(OUT + "bg_sunset.png")


def sun():
    im = Image.new("RGBA", (220, 220), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    for a in range(0, 360, 30):
        r1, r2 = 70, 100
        x1, y1 = 110 + r1 * math.cos(math.radians(a)), 110 + r1 * math.sin(math.radians(a))
        x2, y2 = 110 + r2 * math.cos(math.radians(a)), 110 + r2 * math.sin(math.radians(a))
        d.line([(x1, y1), (x2, y2)], fill=(255, 200, 60, 255), width=10)
    d.ellipse([40, 40, 180, 180], fill=(255, 220, 90, 255), outline=(230, 150, 40, 255), width=5)
    im.save(OUT + "sun.png")


def boat():
    im = Image.new("RGBA", (200, 120), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.polygon([(20, 60), (180, 60), (150, 100), (50, 100)], fill=(200, 80, 60, 255), outline=INK, width=4)
    d.line([(100, 60), (100, 10)], fill=INK, width=5)
    d.polygon([(104, 14), (104, 52), (160, 52)], fill=(255, 250, 240, 255), outline=INK, width=3)
    im.save(OUT + "boat.png")


def bird():
    im = Image.new("RGBA", (120, 60), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.line([(10, 30), (40, 10), (60, 30)], fill=INK, width=5)
    d.line([(60, 30), (80, 10), (110, 30)], fill=INK, width=5)
    im.save(OUT + "bird.png")


def cloud():
    im = Image.new("RGBA", (360, 150), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    for box in [(20, 60, 160, 140), (90, 20, 240, 130), (180, 50, 340, 140), (60, 80, 300, 140)]:
        d.ellipse(box, fill=(255, 255, 255, 235))
    im.save(OUT + "cloud.png")


def ripple():
    im = Image.new("RGBA", (300, 60), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.ellipse([10, 20, 290, 45], outline=(255, 255, 255, 200), width=4)
    d.ellipse([60, 26, 240, 40], outline=(255, 255, 255, 160), width=3)
    im.save(OUT + "ripple.png")


def star_moon():
    im = Image.new("RGBA", (160, 160), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.ellipse([20, 20, 140, 140], fill=(255, 250, 220, 255))
    d.ellipse([50, 10, 150, 110], fill=(0, 0, 0, 0))
    im.save(OUT + "moon.png")


for fn in [bg_lake, bg_river, bg_mountains, bg_forest, bg_sunset, sun, boat, bird, cloud, ripple, star_moon]:
    fn()
print("art ok")
