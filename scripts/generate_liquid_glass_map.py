"""
Generates a smooth 256x256 Rounded-Rectangle Convex Lens Displacement Normal Map
for SVG <feDisplacementMap> Real Liquid Glass optical refraction.
Center remains neutral (128, 128) so text stays razor sharp, while the outer
bezel slopes smoothly to bend background cosmic nebulas & stars like thick optical glass.
"""

from __future__ import annotations

from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
OUT_PNG = ROOT / "public" / "images" / "liquid-glass-map.png"


def generate_liquid_glass_map(size: int = 256) -> Image.Image:
    coords = np.linspace(-1.0, 1.0, size, dtype=np.float32)
    yy, xx = np.meshgrid(coords, coords, indexing="ij")

    # Rounded squircle SDF inside [-0.96, 0.96]
    half = 0.92
    radius = 0.30
    qx = np.abs(xx) - (half - radius)
    qy = np.abs(yy) - (half - radius)
    out_x = np.maximum(qx, 0.0)
    out_y = np.maximum(qy, 0.0)
    sdf = np.hypot(out_x, out_y) + np.minimum(np.maximum(qx, qy), 0.0) - radius

    # Distance inward from bezel edge (0 at edge, >0 inside)
    depth = np.clip(-sdf, 0.0, 1.0)
    bezel = 0.30

    # Smooth convex spherical meniscus profile (flat interior, curved refractive rim)
    u = np.clip(depth / bezel, 0.0, 1.0)
    height = np.sin(u * (np.pi * 0.5)) ** 0.65

    # Compute surface slope normals (dH/dx, dH/dy)
    gy, gx = np.gradient(height)
    max_slope = max(float(np.max(np.abs(gx))), float(np.max(np.abs(gy))), 1e-5)

    nx = np.clip(gx / max_slope, -1.0, 1.0)
    ny = np.clip(gy / max_slope, -1.0, 1.0)

    # Encode signed slope [-1..1] -> [0..255] with neutral center (128, 128)
    r = np.clip(128.0 + nx * 124.0, 0, 255).astype(np.uint8)
    g = np.clip(128.0 + ny * 124.0, 0, 255).astype(np.uint8)
    b = np.full_like(r, 128, dtype=np.uint8)
    a = np.full_like(r, 255, dtype=np.uint8)

    img = Image.fromarray(np.stack([r, g, b, a], axis=-1), mode="RGBA")
    return img.filter(ImageFilter.GaussianBlur(radius=1.1))


def main() -> None:
    OUT_PNG.parent.mkdir(parents=True, exist_ok=True)
    disp_map = generate_liquid_glass_map(256)
    disp_map.save(OUT_PNG, format="PNG", optimize=True)
    print(f"Generated {OUT_PNG.name} ({OUT_PNG.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
