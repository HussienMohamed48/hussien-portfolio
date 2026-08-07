from PIL import Image, ImageDraw, ImageFont
import math, random

W, H = 1200, 630
PRIMARY = (37, 99, 235)     # #2563EB
ACCENT = (56, 189, 248)     # #38BDF8
BG = (2, 6, 23)             # #020617

img = Image.new("RGB", (W, H), BG)
draw = ImageDraw.Draw(img, "RGBA")

# Subtle dot grid texture
dot_spacing = 28
for x in range(0, W, dot_spacing):
    for y in range(0, H, dot_spacing):
        # fade dots out toward the edges for a vignette feel
        cx, cy = W * 0.72, H * 0.5
        dist = math.hypot(x - cx, y - cy)
        alpha = max(0, 60 - dist / 14)
        if alpha > 2:
            draw.ellipse([x - 1, y - 1, x + 1, y + 1], fill=(37, 99, 235, int(alpha)))

# Ambient glow blobs (approximated with layered translucent circles)
glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
gdraw = ImageDraw.Draw(glow)
for r, color, cx, cy in [
    (340, (37, 99, 235, 70), 900, 200),
    (260, (56, 189, 248, 55), 980, 420),
]:
    gdraw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=color)
glow = glow.filter(__import__("PIL.ImageFilter", fromlist=["ImageFilter"]).GaussianBlur(90))
img = Image.alpha_composite(img.convert("RGBA"), glow)
draw = ImageDraw.Draw(img, "RGBA")

# Constellation motif (right side), echoing the hero illustration
random.seed(7)
nodes = [
    (900, 140), (1020, 90), (1080, 220), (960, 260),
    (1000, 380), (870, 340), (1100, 440), (940, 480),
]
links = [(0,1),(0,3),(1,2),(2,3),(3,4),(3,5),(4,6),(4,7),(5,7),(6,7)]

for a, b in links:
    x1, y1 = nodes[a]
    x2, y2 = nodes[b]
    draw.line([x1, y1, x2, y2], fill=(56, 189, 248, 90), width=2)

for i, (x, y) in enumerate(nodes):
    color = PRIMARY if i % 2 == 0 else ACCENT
    r = 6 if i % 3 else 8
    draw.ellipse([x - r - 8, y - r - 8, x + r + 8, y + r + 8], fill=(*color, 35))
    draw.ellipse([x - r, y - r, x + r, y + r], fill=(*color, 255))

# Text content
poppins_bold = ImageFont.truetype("/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf", 62)
poppins_medium = ImageFont.truetype("/usr/share/fonts/truetype/google-fonts/Poppins-Medium.ttf", 30)
mono = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf", 22)

margin_x = 90

# Eyebrow badge
badge_text = "PORTFOLIO"
draw.text((margin_x, 150), "● " + badge_text, font=mono, fill=(56, 189, 248, 230))

# Name
draw.text((margin_x, 200), "Hussien Mohamed Said", font=poppins_bold, fill=(255, 255, 255, 255))

# Title (wrapped)
title_line1 = "Full Stack Developer — Front-End Focused"
title_line2 = "React.js  ·  ASP.NET  ·  Computer Science Student"
draw.text((margin_x, 300), title_line1, font=poppins_medium, fill=(148, 163, 184, 255))
draw.text((margin_x, 344), title_line2, font=poppins_medium, fill=(148, 163, 184, 255))

# Bottom hairline + tag
draw.line([margin_x, 470, margin_x + 340, 470], fill=(30, 41, 59, 255), width=2)
draw.text((margin_x, 490), "hussien.482284@gmail.com", font=mono, fill=(100, 116, 139, 255))

img.convert("RGB").save("/home/claude/portfolio/public/og-image.png", quality=95)
print("saved")
