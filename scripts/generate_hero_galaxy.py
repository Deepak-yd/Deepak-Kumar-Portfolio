"""
Python JWST-Style Spiral Galaxy & Accretion Generator (NumPy).
Precomputes:
  1. 2,600 spiral arm, core & halo stars with astrophysical colors
     (champagne-gold core, rose-magenta H-II knots, electric sapphire & ice-cyan arms)
     and 16 flagged supergiants for crisp 6-point JWST diffraction spikes
  2. 36 luminous nebula gas clouds + 22 inner dark dust-lane knots for photographic 3D depth
  3. 140 multi-depth parallax deep-field background stars

Output:
  public/data/hero-galaxy.json
"""

from __future__ import annotations

import json
import math
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
OUT_JSON = ROOT / "public" / "data" / "hero-galaxy.json"


def build_galaxy_stars(rng: np.random.Generator, count: int = 2600) -> list[list]:
    """
    Each row: [r, theta, z, size, brightness, colorIndex, speedFactor, phase, isGiant]
      colorIndex:
        0 = warm champagne-white core
        1 = golden amber inner bulge
        2 = pure starlight white
        3 = rose-magenta H-II nursery
        4 = luminous violet-lavender
        5 = electric sapphire / ice-cyan
        6 = pale sky blue
        7 = cool slate-silver halo
    """
    core_n = int(count * 0.17)
    arm_n = int(count * 0.70)
    halo_n = count - core_n - arm_n

    rows: list[list] = []

    # 1. Golden-white galactic core bulge
    r_core = np.power(rng.random(core_n), 1.65) * 0.25
    th_core = rng.random(core_n) * math.tau
    z_core = rng.normal(0.0, 0.056, core_n) * (1.0 - r_core * 1.35)
    for i in range(core_n):
        r = float(r_core[i])
        p = rng.random()
        col = 0 if p < 0.48 else (1 if p < 0.82 else 2)
        rows.append([
            round(r, 4),
            round(float(th_core[i]), 4),
            round(float(z_core[i]), 4),
            round(float(0.75 + rng.random() * 1.6), 3),
            round(float(0.46 + rng.random() * 0.54), 3),
            col,
            round(float(1.48 - r * 1.15), 3),
            round(float(rng.random() * math.tau), 3),
            0,
        ])

    # 2. Logarithmic spiral arms (2 dominant major + 2 delicate secondary spurs)
    arm_angles = [0.0, math.pi, math.pi * 0.54, math.pi * 1.54]
    arm_weights = [0.36, 0.36, 0.14, 0.14]
    arm_choices = rng.choice(4, size=arm_n, p=arm_weights)
    twist = 2.75
    giants_left = 16

    for i in range(arm_n):
        arm = int(arm_choices[i])
        is_major = arm < 2
        u = float(rng.random())
        r = 0.09 + math.pow(u, 1.15) * 0.98
        base_theta = arm_angles[arm] + twist * math.log1p(r * 3.7)
        spread = (0.13 if is_major else 0.24) + r * (0.27 if is_major else 0.38)
        theta = base_theta + float(rng.normal(0.0, spread))
        z = float(rng.normal(0.0, 0.026 + (1.0 - min(r, 1.0)) * 0.024))

        p = rng.random()
        if r < 0.29:
            col = 1 if p < 0.38 else (0 if p < 0.68 else 3)
        elif r < 0.58:
            col = 3 if p < 0.22 else (4 if p < 0.54 else (2 if p < 0.72 else 5))
        else:
            col = 5 if p < 0.48 else (6 if p < 0.78 else (4 if p < 0.9 else 7))

        is_giant = 0
        if is_major and giants_left > 0 and 0.22 < r < 0.9 and rng.random() < 0.024:
            is_giant = 1
            giants_left -= 1
            size = 2.4 + rng.random() * 1.1
            alpha = 0.95
            if col not in (0, 2, 5):
                col = 2
        else:
            size = 0.55 + (rng.random() ** 2.15) * (2.25 if is_major else 1.5)
            alpha = (0.38 if is_major else 0.24) + rng.random() * (0.58 if is_major else 0.42)
            alpha *= max(0.32, 1.0 - r * 0.44)

        rows.append([
            round(r, 4),
            round(theta % math.tau, 4),
            round(z, 4),
            round(float(size), 3),
            round(float(alpha), 3),
            col,
            round(float(0.6 + 0.6 / (0.36 + r)), 3),
            round(float(rng.random() * math.tau), 3),
            is_giant,
        ])

    # 3. Outer halo dust stars
    for _ in range(halo_n):
        r = 0.26 + float(rng.random()) * 0.96
        theta = float(rng.random() * math.tau)
        z = float(rng.normal(0.0, 0.14))
        col = int(rng.choice([4, 6, 7]))
        rows.append([
            round(r, 4),
            round(theta, 4),
            round(z, 4),
            round(float(0.45 + rng.random() * 0.95), 3),
            round(float(0.14 + rng.random() * 0.34), 3),
            col,
            round(float(0.46 + 0.32 / (0.5 + r)), 3),
            round(float(rng.random() * math.tau), 3),
            0,
        ])

    # Keep flagged giants first after shuffle so mobile prefix always includes crisp bright stars
    giants = [row for row in rows if row[8] == 1]
    regular = [row for row in rows if row[8] == 0]
    rng.shuffle(regular)
    return giants + regular


def build_nebula_knots(rng: np.random.Generator, count: int = 36) -> list[list]:
    """
    Luminous gas clouds along the spiral arms.
    Each row: [r, theta, z, radiusNorm, alpha, tintIndex]
      tintIndex: 0=champagne-gold core, 1=rose-magenta H-II, 2=violet-indigo, 3=ice-cyan
    """
    knots: list[list] = []
    # Core bulge knots
    for i in range(4):
        knots.append([
            round(float(0.025 + i * 0.042), 4),
            round(float(i * math.pi * 0.5 + rng.uniform(-0.18, 0.18)), 4),
            0.0,
            round(float(0.24 + rng.random() * 0.12), 3),
            round(float(0.072 - i * 0.009), 3),
            0,
        ])

    remaining = count - len(knots)
    twist = 2.75
    for i in range(remaining):
        arm = i % 2
        u = (i // 2) / max(1, remaining // 2 - 1)
        r = 0.16 + u * 0.8 + float(rng.uniform(-0.04, 0.04))
        theta = arm * math.pi + twist * math.log1p(r * 3.7) + float(rng.normal(0.0, 0.11))
        if r < 0.36:
            tint = 0 if rng.random() < 0.4 else 1
        elif r < 0.62:
            tint = 1 if rng.random() < 0.38 else 2
        else:
            tint = 3 if rng.random() < 0.62 else 2

        knots.append([
            round(float(r), 4),
            round(float(theta % math.tau), 4),
            round(float(rng.normal(0.0, 0.018)), 4),
            round(float(0.15 + r * 0.15 + rng.random() * 0.07), 3),
            round(float(0.05 * (1.0 - r * 0.42)), 3),
            tint,
        ])
    return knots


def build_dust_lanes(rng: np.random.Generator, count: int = 22) -> list[list]:
    """
    Dark translucent dust filaments running along the inner trailing edge of
    the two major spiral arms for realistic JWST depth contrast.
    Each row: [r, theta, z, radiusNorm, alpha]
    """
    twist = 2.75
    lanes: list[list] = []
    for i in range(count):
        arm = i % 2
        u = (i // 2) / max(1, count // 2 - 1)
        r = 0.18 + u * 0.68
        # Offset slightly behind the bright arm crest
        theta = arm * math.pi + twist * math.log1p(r * 3.7) - 0.18 + float(rng.normal(0.0, 0.05))
        lanes.append([
            round(float(r), 4),
            round(float(theta % math.tau), 4),
            0.0,
            round(float(0.11 + r * 0.11), 3),
            round(float(0.32 * (1.0 - r * 0.45)), 3),
        ])
    return lanes


def build_bg_stars(rng: np.random.Generator, count: int = 140) -> list[list]:
    """Distant multi-depth parallax stars: [x, y, r, alpha, phase, speed, glint, depth]."""
    stars: list[list] = []
    for i in range(count):
        glint = 1 if i < 14 else 0
        depth = round(float(0.35 + rng.random() * 0.95), 2)
        stars.append([
            round(float(rng.random()), 4),
            round(float(rng.random()), 4),
            round(float(1.15 + rng.random() * 0.85 if glint else 0.4 + rng.random() * 0.95), 3),
            round(float(0.58 + rng.random() * 0.36 if glint else 0.14 + rng.random() * 0.48), 3),
            round(float(rng.random() * math.tau), 3),
            round(float(0.6 + rng.random() * 1.5), 3),
            glint,
            depth,
        ])
    return stars


def main() -> None:
    rng = np.random.default_rng(20261222)
    payload = {
        "version": 2,
        "stars": build_galaxy_stars(rng, count=2600),
        "nebula": build_nebula_knots(rng, count=36),
        "dust": build_dust_lanes(rng, count=22),
        "bgStars": build_bg_stars(rng, count=140),
    }

    OUT_JSON.parent.mkdir(parents=True, exist_ok=True)
    OUT_JSON.write_text(json.dumps(payload, separators=(",", ":")), encoding="utf-8")
    size_kb = OUT_JSON.stat().st_size / 1024.0
    print(
        f"Generated {OUT_JSON.relative_to(ROOT)} ({size_kb:.1f} KB) | "
        f"galaxyStars={len(payload['stars'])}, nebula={len(payload['nebula'])}, "
        f"dust={len(payload['dust'])}, bgStars={len(payload['bgStars'])}"
    )


if __name__ == "__main__":
    main()
