"""
Python Hero Background Animation Generator (NumPy).
Computes compact, high-precision mathematical geometry & physics offline so the
browser renders a crisp 60fps monochrome orbital-wave canvas behind the Hero:

  1. Geodesic Fibonacci Orbital Shell + Nearest-Neighbor Constellation Edges
  2. Tilted 3D Elliptical Orbital Rings with Moving Telemetry Ticks
  3. Perspective Topographic Gravity-Wave Horizon LUT (harmonic Bessel-like ridges)
  4. Divergence-Free Curl-Flow Streamline Particles (smooth aerodynamic drift)

Output:
  public/data/hero-orbital-wave.json
"""

from __future__ import annotations

import json
import math
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
OUT_JSON = ROOT / "public" / "data" / "hero-orbital-wave.json"


def round_list(arr: np.ndarray, decimals: int = 4) -> list:
    return np.round(arr, decimals).tolist()


def build_fibonacci_constellation(rng: np.random.Generator, count: int = 84) -> dict:
    """Distributes points on a slightly oblate 3D shell that frames the centered portrait."""
    golden_angle = math.pi * (3.0 - math.sqrt(5.0))
    idx = np.arange(count, dtype=np.float64)
    y_norm = 1.0 - (idx / max(count - 1, 1)) * 2.0  # -1..1
    ring_r = np.sqrt(np.clip(1.0 - y_norm * y_norm, 0.0, 1.0))
    theta = golden_angle * idx

    # Slight radial variation for depth layering without cluttering the center
    radial = 1.18 + 0.34 * rng.random(count)
    xs = np.cos(theta) * ring_r * radial * 1.48  # wider horizontally for landscape & widescreen
    ys = y_norm * radial * 0.78
    zs = np.sin(theta) * ring_r * radial * 1.15

    # Keep the central face/wordmark corridor breathing cleanly
    core_dist = np.sqrt((xs / 0.82) ** 2 + (ys / 0.56) ** 2)
    push = np.where(core_dist < 1.0, 1.0 / np.maximum(core_dist, 0.42), 1.0)
    xs *= np.where(np.abs(zs) < 0.38, np.minimum(push, 1.38), 1.0)

    pts = np.stack([xs, ys, zs], axis=1)
    sizes = 1.0 + rng.random(count) * 1.8
    brightness = 0.28 + 0.62 * rng.random(count)
    phases = rng.random(count) * math.tau

    # Pairwise distance matrix for crisp nearest-neighbor constellation edges
    diff = pts[:, None, :] - pts[None, :, :]
    dist = np.linalg.norm(diff, axis=-1)
    np.fill_diagonal(dist, np.inf)

    edge_set: dict[tuple[int, int], float] = {}
    max_edge_dist = 0.92
    for i in range(count):
        nearest = np.argsort(dist[i])[:3]
        for j in nearest:
            d = float(dist[i, j])
            if d > max_edge_dist:
                continue
            a, b = (i, int(j)) if i < j else (int(j), i)
            w = float(np.clip(1.0 - d / max_edge_dist, 0.12, 1.0))
            if (a, b) not in edge_set or w > edge_set[(a, b)]:
                edge_set[(a, b)] = w

    nodes = [
        [round(float(xs[i]), 4), round(float(ys[i]), 4), round(float(zs[i]), 4), round(float(sizes[i]), 3), round(float(brightness[i]), 3), round(float(phases[i]), 3)]
        for i in range(count)
    ]
    edges = [[a, b, round(w, 3)] for (a, b), w in sorted(edge_set.items())]

    return {"nodes": nodes, "edges": edges}


def build_orbital_rings() -> list[dict]:
    """Computes three tilted 3D elliptical orbital rings with angular tick markers."""
    specs = [
        {"rx": 1.34, "ry": 0.42, "tiltX": 0.46, "tiltZ": -0.22, "speed": 0.11, "alpha": 0.22, "segments": 96, "ticks": 6},
        {"rx": 1.72, "ry": 0.56, "tiltX": -0.34, "tiltZ": 0.18, "speed": -0.075, "alpha": 0.16, "segments": 108, "ticks": 8},
        {"rx": 2.08, "ry": 0.68, "tiltX": 0.18, "tiltZ": -0.08, "speed": 0.052, "alpha": 0.11, "segments": 120, "ticks": 5},
    ]
    rings = []
    for s in specs:
        t = np.linspace(0.0, math.tau, s["segments"], endpoint=False)
        x0 = np.cos(t) * s["rx"]
        y0 = np.sin(t) * s["ry"]
        z0 = np.zeros_like(t)

        # Rotate around X then Z
        cx, sx = math.cos(s["tiltX"]), math.sin(s["tiltX"])
        cz, sz = math.cos(s["tiltZ"]), math.sin(s["tiltZ"])

        y1 = y0 * cx - z0 * sx
        z1 = y0 * sx + z0 * cx
        x2 = x0 * cz - y1 * sz
        y2 = x0 * sz + y1 * cz
        z2 = z1

        # Also select evenly spaced satellite indices
        tick_idx = np.linspace(0, s["segments"], s["ticks"], endpoint=False, dtype=int).tolist()
        rings.append(
            {
                "points": round_list(np.stack([x2, y2, z2], axis=1), 4),
                "speed": s["speed"],
                "alpha": s["alpha"],
                "ticks": tick_idx,
            }
        )
    return rings


def build_wave_horizon(rows: int = 18, cols: int = 58, ticks: int = 60) -> dict:
    """
    Precomputes a seamless periodic gravity-wave surface using radial Bessel-like
    harmonic interference and side-weighted amplitude envelope (quiet center behind text).
    """
    u = np.linspace(-1.0, 1.0, cols, dtype=np.float64)
    v = np.linspace(0.0, 1.0, rows, dtype=np.float64)  # 0 = far horizon, 1 = foreground
    uu, vv = np.meshgrid(u, v)

    # Flank envelope lifts curves on left/right edges while keeping the center calm
    flank = 0.28 + 0.72 * np.power(np.abs(uu), 1.35)
    depth_fade = np.power(vv, 0.72) * (1.0 - 0.16 * np.power(vv, 3.0))

    phases = np.linspace(0.0, math.tau, ticks, endpoint=False)
    # Compact static spatial modes so runtime only blends 3 harmonic terms at 60fps
    r_left = np.sqrt((uu + 0.72) ** 2 + (vv * 0.9 - 0.38) ** 2)
    r_right = np.sqrt((uu - 0.74) ** 2 + (vv * 0.9 - 0.42) ** 2)

    mode_a = np.cos(r_left * 9.5) * np.exp(-r_left * 1.15) * flank
    mode_b = np.sin(r_right * 8.4) * np.exp(-r_right * 1.15) * flank
    mode_c = np.sin(uu * math.pi * 2.5 + vv * 4.2) * 0.45 * flank

    # Precompute loop envelope lookup rows for smooth harmonic breathing
    lut = [
        round(float(0.55 * math.sin(p) + 0.25 * math.cos(2.0 * p) + 0.2 * math.sin(3.0 * p)), 4)
        for p in phases
    ]

    return {
        "rows": rows,
        "cols": cols,
        "u": round_list(u, 4),
        "v": round_list(v, 4),
        "depthFade": round_list(depth_fade[:, 0], 4),
        "modeA": round_list(mode_a, 3),
        "modeB": round_list(mode_b, 3),
        "modeC": round_list(mode_c, 3),
        "lut": lut,
    }


def build_curl_particles(rng: np.random.Generator, count: int = 56) -> list[list[float]]:
    """
    Seeds subtle monochrome dust motes with divergence-free curl velocity derived
    from a smooth stream function psi(x, y) = sin(2.4*x)*cos(1.8*y) + 0.5*cos(3.2*(x+y)).
    """
    xs = rng.uniform(-1.0, 1.0, count)
    ys = rng.uniform(-1.0, 1.0, count)

    eps = 0.015

    def psi(x: np.ndarray, y: np.ndarray) -> np.ndarray:
        return np.sin(x * 2.4) * np.cos(y * 1.8) + 0.45 * np.cos((x + y) * 2.8)

    # Divergence-free velocity field: vx = d(psi)/dy, vy = -d(psi)/dx
    vx = (psi(xs, ys + eps) - psi(xs, ys - eps)) / (2.0 * eps)
    vy = -(psi(xs + eps, ys) - psi(xs - eps, ys)) / (2.0 * eps)
    mag = np.maximum(np.hypot(vx, vy), 0.2)
    vx = (vx / mag) * (0.016 + 0.024 * rng.random(count))
    vy = (vy / mag) * (0.012 + 0.018 * rng.random(count))

    particles = []
    for i in range(count):
        particles.append(
            [
                round(float(xs[i]), 4),
                round(float(ys[i]), 4),
                round(float(vx[i]), 4),
                round(float(vy[i]), 4),
                round(float(0.65 + rng.random() * 1.25), 3),
                round(float(0.16 + rng.random() * 0.42), 3),
                round(float(rng.random() * math.tau), 3),
            ]
        )
    return particles


def main() -> None:
    rng = np.random.default_rng(20261220)
    payload = {
        "version": 1,
        "constellation": build_fibonacci_constellation(rng, count=84),
        "orbitalRings": build_orbital_rings(),
        "waveHorizon": build_wave_horizon(rows=18, cols=58, ticks=60),
        "curlParticles": build_curl_particles(rng, count=56),
    }

    OUT_JSON.parent.mkdir(parents=True, exist_ok=True)
    OUT_JSON.write_text(json.dumps(payload, separators=(",", ":")), encoding="utf-8")
    size_kb = OUT_JSON.stat().st_size / 1024.0
    print(
        f"Generated {OUT_JSON.relative_to(ROOT)} ({size_kb:.1f} KB) | "
        f"nodes={len(payload['constellation']['nodes'])}, "
        f"edges={len(payload['constellation']['edges'])}, "
        f"rings={len(payload['orbitalRings'])}, "
        f"wave={payload['waveHorizon']['rows']}x{payload['waveHorizon']['cols']}, "
        f"particles={len(payload['curlParticles'])}"
    )


if __name__ == "__main__":
    main()
