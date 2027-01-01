from PIL import Image, ImageDraw
import os

def make_icon(size):
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    # rounded square background
    r = int(size * 0.22)
    d.rounded_rectangle([0, 0, size - 1, size - 1], radius=r, fill=(30, 58, 95, 255))
    # globe
    cx, cy, rad = size // 2, size // 2, int(size * 0.33)
    d.ellipse([cx - rad, cy - rad, cx + rad, cy + rad], fill=(74, 157, 236, 255))
    # stylized continents (green blobs)
    g = (46, 158, 91, 255)
    s = size / 192.0
    def blob(pts):
        d.polygon([(cx + int((x - 96) * s * 1.1), cy + int((y - 96) * s * 1.1)) for x, y in pts], fill=g)
    blob([(60, 60), (85, 55), (95, 75), (80, 95), (62, 88)])       # Europa/Asien west
    blob([(95, 55), (130, 62), (138, 88), (112, 92), (98, 78)])    # Asien ost
    blob([(70, 105), (88, 100), (95, 125), (80, 140), (66, 128)])  # Afrika
    blob([(120, 115), (140, 110), (148, 130), (128, 138)])         # Australien
    # meridian lines
    d.arc([cx - rad, cy - rad, cx + rad, cy + rad], 0, 360, fill=(255, 255, 255, 90), width=max(1, int(2 * s)))
    return im

os.makedirs("/tmp/apk/res/mipmap-mdpi", exist_ok=True)
os.makedirs("/tmp/apk/res/mipmap-hdpi", exist_ok=True)
os.makedirs("/tmp/apk/res/mipmap-xhdpi", exist_ok=True)
os.makedirs("/tmp/apk/res/mipmap-xxhdpi", exist_ok=True)
os.makedirs("/tmp/apk/res/mipmap-xxxhdpi", exist_ok=True)
for name, size in [("mdpi", 48), ("hdpi", 72), ("xhdpi", 96), ("xxhdpi", 144), ("xxxhdpi", 192)]:
    make_icon(size).save(f"/tmp/apk/res/mipmap-{name}/ic_launcher.png")
print("icons done")
