#!/usr/bin/env python3
"""Regenerate the portfolio's image derivatives from images/profile-photo.png.

Usage (from the portfolio folder):
    python3 scripts/build-images.py

Needs Pillow (`pip install pillow`). The OG card uses DejaVu fonts when they
are installed; on other systems it still runs with Pillow's default font.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
IMAGES = ROOT / "images"
SOURCE = IMAGES / "profile-photo.png"

INK = "#101413"
INK_2 = "#3B423E"
MUTED = "#59615D"
PAPER = "#F1F3F2"
RULE = "#D3D8D5"
ACCENT = "#7B2D2D"


def load_font(bold_serif, sans, size):
    for candidate in (bold_serif, sans):
        try:
            return ImageFont.truetype(candidate, size)
        except OSError:
            continue
    return ImageFont.load_default()


def main():
    src = Image.open(SOURCE).convert("RGB")
    width, height = src.size

    # 4:5 portrait, full height, centred horizontally
    crop_width = int(height * 4 / 5)
    left = (width - crop_width) // 2
    portrait = src.crop((left, 0, left + crop_width, height))

    for target_width in (600, 900):
        target_height = int(target_width * 5 / 4)
        frame = portrait.resize((target_width, target_height), Image.LANCZOS)
        frame.save(IMAGES / f"profile-photo-{target_width}.webp", "WEBP", quality=84, method=6)
        frame.save(IMAGES / f"profile-photo-{target_width}.jpg", "JPEG", quality=86, optimize=True, progressive=True)
        print(f"wrote profile-photo-{target_width}.webp / .jpg ({target_width}x{target_height})")

    icon = src.resize((180, 180), Image.LANCZOS)
    icon.save(IMAGES / "apple-touch-icon.png", optimize=True)
    print("wrote apple-touch-icon.png (180x180)")

    # 1200x630 social card: type on paper at left, portrait panel at right
    og_width, og_height = 1200, 630
    card = Image.new("RGB", (og_width, og_height), PAPER)
    draw = ImageDraw.Draw(card)

    panel_width = 440
    panel_crop_width = int(height * panel_width / og_height)
    panel_left = (width - panel_crop_width) // 2
    panel = src.crop((panel_left, 0, panel_left + panel_crop_width, height)).resize((panel_width, og_height), Image.LANCZOS)
    card.paste(panel, (og_width - panel_width, 0))

    draw.line([(og_width - panel_width - 1, 0), (og_width - panel_width - 1, og_height)], fill="#C9CFCD", width=2)
    draw.rectangle([80, 96, 136, 100], fill=ACCENT)

    serif_paths = (
        "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf",
        "/Library/Fonts/DejaVuSerif.ttf",
        "C:/Windows/Fonts/DejaVuSerif.ttf",
    )
    sans_paths = (
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/Library/Fonts/DejaVuSans.ttf",
        "C:/Windows/Fonts/DejaVuSans.ttf",
    )

    serif = next((p for p in serif_paths if Path(p).exists()), None)
    sans = next((p for p in sans_paths if Path(p).exists()), None)

    name_font = load_font(serif, sans, 84)
    role_font = load_font(sans, sans, 27)
    small_font = load_font(sans, sans, 23)

    draw.text((80, 114), "Muhammad", font=name_font, fill=INK)
    draw.text((80, 210), "Shaban", font=name_font, fill=INK)
    draw.text((80, 306), "Aftab", font=name_font, fill=INK)
    draw.text((80, 428), "AI Engineer", font=role_font, fill=INK_2)
    draw.line([(80, 484), (620, 484)], fill=RULE, width=2)
    draw.text((80, 506), "shabanaftab01@gmail.com", font=small_font, fill=MUTED)
    draw.text((80, 544), "Faisalabad, Pakistan", font=small_font, fill=MUTED)

    card.save(IMAGES / "og-image.jpg", "JPEG", quality=88, optimize=True, progressive=True)
    print("wrote og-image.jpg (1200x630)")


if __name__ == "__main__":
    main()
