from PIL import Image, ImageDraw, ImageFont
from pathlib import Path

OUT = Path('/home/ubuntu/work/Build-Resilient-API-Service-Layer/video_frames')
OUT.mkdir(exist_ok=True)
W, H = 1280, 720
BG = '#f7f7f4'; INK = '#17212b'; MUTED = '#687278'; GREEN = '#567064'; CARD = '#ffffff'
font_paths = ['/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf']
bold_paths = ['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf']
font = lambda size, bold=False: ImageFont.truetype((bold_paths if bold else font_paths)[0], size)

def slide(number, title, subtitle, body, image=None):
    im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im)
    d.rectangle((0, 0, W, 12), fill=GREEN)
    d.text((70, 54), f'DEVMARKET  /  WALKTHROUGH {number}', font=font(20, True), fill=GREEN)
    d.text((70, 105), title, font=font(48, True), fill=INK)
    d.text((70, 180), subtitle, font=font(24), fill=MUTED)
    y = 260
    for line in body:
        d.rounded_rectangle((70, y-10, 1170, y+62), 12, fill=CARD, outline='#e1e4df', width=2)
        d.text((95, y+10), line, font=font(26), fill=INK)
        y += 92
    if image:
        src = Image.open(image).convert('RGB'); src.thumbnail((520, 420))
        x = 690; yy = 240
        im.paste(src, (x, yy))
    return im

frames = []
frames.append(slide(1, 'Build resilient API access', 'A centralized service layer for the DevMarket dashboard.', ['One Axios instance owns the base URL.', 'Pages call named services, not fetch or hardcoded URLs.']))
frames.append(slide(2, 'The Products bug', 'The effect wrote products and depended on products.', ['Before: every response triggered another request.', 'After: useEffect(..., []) runs once on mount.', 'A cleanup guard prevents late updates after unmount.']))
frames.append(slide(3, 'The Cart bug', 'React state updates must be immutable.', ['Before: mutate item; setCart(sameArray).', 'After: map returns a new array and spread returns a new item.', 'The quantity and total now re-render immediately.']))
frames.append(slide(4, 'Request and response policy', 'Interceptors keep cross-cutting behavior in one place.', ['Request: attach Authorization: Bearer <token> when present.', 'Response: one policy logs 401, 403, and 5xx conditions.', 'Errors are rethrown so pages retain loading/error behavior.']))
shot = '/home/ubuntu/screenshots/5173-i38izww8g0m8ir0_2026-08-27_18-26-20_4787.webp'
frames.append(slide(5, 'Validation', 'The corrected interface loads the product grid from Fake Store API.', ['npm run build passes.', 'The browser smoke test rendered 20 products.', 'See AUDIT_REPORT.md and BUG_REPORT.md for the full explanation.'], shot))
for idx, im in enumerate(frames, 1): im.save(OUT / f'frame-{idx:02d}.png')
print(OUT)
