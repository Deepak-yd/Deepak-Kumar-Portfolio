"""
Python Studio Hero Pipeline (Pillow + NumPy).
Generates cohesive Obsidian-Studio assets for the redesigned Hero:
  1. public/images/deepak-hero-studio.png  -- Chroma-keyed cutout with studio highlight roll-off,
                                              cool ambient shadow tone, and directional rim lighting
  2. public/data/hero-cloud-desktop.json   -- Crisp reveal particle cloud (desktop)
  3. public/data/hero-cloud-mobile.json    -- Crisp reveal particle cloud (mobile)
  4. public/data/hero-wave-lut.json        -- Precomputed harmonic LUT texture rows for WebGL aurora & terrain shader
"""

from __future__ import annotations

import json
import math
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
SRC_IMG = ROOT / "public" / "images" / "deepak-greenscreen.jpg"
OUT_PNG = ROOT / "public" / "images" / "deepak-hero-studio.png"
OUT_DESKTOP_JSON = ROOT / "public" / "data" / "hero-cloud-desktop.json"
OUT_MOBILE_JSON = ROOT / "public" / "data" / "hero-cloud-mobile.json"
OUT_WAVE_LUT_JSON = ROOT / "public" / "data" / "hero-wave-lut.json"


def build_studio_portrait(src_path: Path) -> Image.Image:
    """Extracts portrait silhouette, applies subtle studio tonal grading, and adds dual rim highlights."""
    with Image.open(src_path) as im:
        im_rgb = im.convert("RGB")
        w, h = im_rgb.size
        crop_top = int(h * 0.28)
        cropped = im_rgb.crop((0, crop_top, w, h))

    arr = np.asarray(cropped, dtype=np.float32) / 255.0
    r = arr[:, :, 0]
    g = arr[:, :, 1]
    b = arr[:, :, 2]

    max_rb = np.maximum(r, b)
    green_excess = g - max_rb

    # Precise chroma-key alpha matte
    alpha = np.ones_like(r, dtype=np.float32)
    hard_green = (g > 0.42) & (green_excess > 0.14)
    alpha[hard_green] = 0.0

    soft_green = (~hard_green) & (g > 0.28) & (green_excess > 0.045)
    t = np.clip((green_excess[soft_green] - 0.045) / 0.095, 0.0, 1.0)
    alpha[soft_green] = 1.0 - t

    # Suppress residual green spill along hair & shirt collar
    spill_mask = green_excess > 0.018
    g = np.where(spill_mask, np.minimum(g, max_rb + 0.012), g)

    # Anti-aliased alpha feather
    alpha_img = Image.fromarray(np.clip(alpha * 255.0, 0, 255).astype(np.uint8), mode="L")
    alpha_blur = np.asarray(alpha_img.filter(ImageFilter.GaussianBlur(radius=0.8)), dtype=np.float32) / 255.0
    alpha = np.minimum(alpha, alpha_blur)

    # Studio tonal grading: gently tame bright white shirt highlights so portrait blends naturally
    # into dark obsidian lighting while preserving crisp natural skin tones
    luma = 0.299 * r + 0.587 * g + 0.114 * b
    sat = np.maximum(np.maximum(r, g), b) - np.minimum(np.minimum(r, g), b)

    # Low-saturation bright areas = white shirt -> subtle cool slate studio shadow roll-off
    shirt_mask = np.clip((luma - 0.52) / 0.42, 0.0, 1.0) * np.clip(1.0 - sat * 3.8, 0.0, 1.0)
    r = r - shirt_mask * 0.145
    g = g - shirt_mask * 0.105
    b = b - shirt_mask * 0.045

    # Gentle bottom vignette fade on torso so portrait melts cleanly into the horizon stage
    hh, ww = r.shape
    ys = np.linspace(0.0, 1.0, hh, dtype=np.float32)[:, None]
    bottom_shade = np.clip((ys - 0.72) / 0.28, 0.0, 1.0) ** 1.4
    r *= 1.0 - bottom_shade * 0.22
    g *= 1.0 - bottom_shade * 0.18
    b *= 1.0 - bottom_shade * 0.08

    # Directional studio rim-light computed from alpha edge gradient
    soft_edge = np.asarray(alpha_img.filter(ImageFilter.GaussianBlur(radius=3.2)), dtype=np.float32) / 255.0
    inner_band = np.clip((1.0 - soft_edge) * 2.1, 0.0, 1.0) * alpha
    gy, gx = np.gradient(soft_edge)
    left_rim = np.clip(gx * 5.2, 0.0, 1.0) * inner_band
    right_rim = np.clip(-gx * 5.2, 0.0, 1.0) * inner_band

    # Cool ice-cyan left rim + refined indigo-silver right rim
    r += left_rim * 0.10 + right_rim * 0.22
    g += left_rim * 0.36 + right_rim * 0.24
    b += left_rim * 0.52 + right_rim * 0.48

    # Crisp micro-contrast curve (gentle S-curve)
    r = np.clip((r - 0.5) * 1.05 + 0.5, 0.0, 1.0)
    g = np.clip((g - 0.5) * 1.05 + 0.5, 0.0, 1.0)
    b = np.clip((b - 0.5) * 1.05 + 0.5, 0.0, 1.0)

    rgba = np.stack(
        [
            np.round(r * 255.0).astype(np.uint8),
            np.round(g * 255.0).astype(np.uint8),
            np.round(b * 255.0).astype(np.uint8),
            np.round(np.clip(alpha, 0.0, 1.0) * 255.0).astype(np.uint8),
        ],
        axis=-1,
    )
    return Image.fromarray(rgba, mode="RGBA")


def build_reveal_cloud(cutout: Image.Image, sample_h: int, world_height: float, y_shift: float) -> dict:
    """Samples clean silhouette points for the brief opening particle-to-portrait convergence reveal."""
    w, h = cutout.size
    aspect = w / max(h, 1)
    sample_w = max(1, round(aspect * sample_h))
    world_width = world_height * aspect

    sampled = cutout.resize((sample_w, sample_h), Image.Resampling.BILINEAR)
    px = np.asarray(sampled, dtype=np.float32)

    ys, xs = np.nonzero(px[:, :, 3] >= 150.0)
    count = len(xs)
    rgb = px[ys, xs, :3] / 255.0
    luma = 0.299 * rgb[:, 0] + 0.587 * rgb[:, 1] + 0.114 * rgb[:, 2]

    # Blend subtle platinum/cyan sheen so opening reveal feels cohesive & studio-lit
    ice_tint = np.array([0.45, 0.78, 0.98], dtype=np.float32)
    blended = np.clip(rgb * 0.82 + ice_tint * 0.18, 0.0, 1.0)

    nx = xs.astype(np.float32) / sample_w - 0.5
    ny = 0.5 - ys.astype(np.float32) / sample_h

    radial = np.maximum(0.0, 1.0 - np.hypot(nx * 1.7, ny * 1.4))
    tx = nx * world_width
    ty = ny * world_height + y_shift
    tz = 0.25 + radial * 0.35 + luma * 0.12

    # Refined vortex convergence start coordinates
    idx = np.arange(count, dtype=np.float32)
    golden = math.pi * (3.0 - math.sqrt(5.0))
    theta = idx * golden
    rad = 1.6 + np.mod(idx * 0.6180339, 1.0) * 3.8
    sx = np.cos(theta) * rad
    sy = (np.mod(idx * 0.381966, 1.0) - 0.5) * 5.2
    sz = np.sin(theta) * (rad * 0.45) - 0.8

    height_ratio = 1.0 - ys.astype(np.float32) / sample_h
    wave = 0.06 * (0.5 + 0.5 * np.sin(nx * 7.5 + ny * 5.0))
    delays = np.clip(height_ratio * 0.24 + wave, 0.0, 0.32)

    return {
        "cutoutUrl": "/images/deepak-hero-studio.png",
        "count": int(count),
        "aspect": round(aspect, 5),
        "positions": np.round(np.column_stack([tx, ty, tz]).ravel(), 3).tolist(),
        "scatterPositions": np.round(np.column_stack([sx, sy, sz]).ravel(), 3).tolist(),
        "colors": np.round(blended.ravel(), 3).tolist(),
        "delays": np.round(delays, 3).tolist(),
    }


def build_wave_lut(samples: int = 128) -> dict:
    """Precomputes smooth multi-octave harmonic profile curves for the WebGL aurora horizon."""
    t = np.linspace(0.0, 2.0 * math.pi, samples, endpoint=False)
    ridge_primary = 0.50 * np.sin(t * 2.0) + 0.28 * np.cos(t * 3.0 + 0.7) + 0.14 * np.sin(t * 5.0)
    ridge_secondary = 0.45 * np.cos(t * 2.0 - 0.4) + 0.32 * np.sin(t * 4.0 + 1.1)
    # Generate calibrated astrolabe compass ticks around a clean studio circle
    ticks = []
    for deg in range(0, 360, 6):
        rad = math.radians(deg)
        major = deg % 30 == 0
        r_in = 0.945 if major else 0.968
        r_out = 1.005 if major else 0.992
        ticks.append([round(math.cos(rad) * r_in, 4), round(math.sin(rad) * r_in, 4)])
        ticks.append([round(math.cos(rad) * r_out, 4), round(math.sin(rad) * r_out, 4)])

    return {
        "samples": samples,
        "ridgePrimary": np.round(ridge_primary, 4).tolist(),
        "ridgeSecondary": np.round(ridge_secondary, 4).tolist(),
        "compassTicks": ticks,
    }


def main() -> None:
    if not SRC_IMG.exists():
        raise FileNotFoundError(f"Source portrait not found: {SRC_IMG}")

    OUT_PNG.parent.mkdir(parents=True, exist_ok=True)
    OUT_DESKTOP_JSON.parent.mkdir(parents=True, exist_ok=True)

    studio_cutout = build_studio_portrait(SRC_IMG)
    studio_cutout.save(OUT_PNG, format="PNG", optimize=True)

    desktop_cloud = build_reveal_cloud(studio_cutout, sample_h=118, world_height=6.2, y_shift=-0.45)
    mobile_cloud = build_reveal_cloud(studio_cutout, sample_h=84, world_height=4.9, y_shift=-0.3)
    wave_lut = build_wave_lut(128)

    OUT_DESKTOP_JSON.write_text(json.dumps(desktop_cloud, separators=(",", ":")), encoding="utf-8")
    OUT_MOBILE_JSON.write_text(json.dumps(mobile_cloud, separators=(",", ":")), encoding="utf-8")
    OUT_WAVE_LUT_JSON.write_text(json.dumps(wave_lut, separators=(",", ":")), encoding="utf-8")

    print(
        f"Generated {OUT_PNG.name} ({OUT_PNG.stat().st_size // 1024} KB), "
        f"{OUT_DESKTOP_JSON.name} ({OUT_DESKTOP_JSON.stat().st_size // 1024} KB, {desktop_cloud['count']} pts), "
        f"{OUT_MOBILE_JSON.name} ({OUT_MOBILE_JSON.stat().st_size // 1024} KB, {mobile_cloud['count']} pts), "
        f"{OUT_WAVE_LUT_JSON.name} ({OUT_WAVE_LUT_JSON.stat().st_size // 1024} KB, {len(wave_lut['compassTicks']) // 2} ticks)"
    )


if __name__ == "__main__":
    main()
