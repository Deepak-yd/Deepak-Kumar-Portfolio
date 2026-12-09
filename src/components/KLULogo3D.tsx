import { useRef, useState } from 'react';

interface KLULogo3DProps {
  href?: string;
}

const EXTRUSION_DEPTHS = [-7, -5.5, -4, -2.5, -1];

/**
 * Interactive 3D animated K L University logo rendered from the exact transparent crest asset,
 * complete with stacked Z-axis extrusion slices, continuous 3D orbital rock, specular sheen,
 * and cursor-reactive gyroscopic tilt.
 */
const KLULogo3D = ({ href = '#about' }: KLULogo3DProps) => {
  const stageRef = useRef<HTMLAnchorElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, hovered: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 30).toFixed(2)),
      ry: Number((nx * 36).toFixed(2)),
      hovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, hovered: false });
  };

  return (
    <a
      ref={stageRef}
      href={href}
      data-cursor="disable"
      aria-label="K L University — B.Tech CSE"
      title="K L University · B.Tech CSE (CGPA 7.89)"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="klu-3d-anchor"
    >
      <div
        className={`klu-3d-stage ${tilt.hovered ? 'is-hovered' : ''}`}
        style={
          tilt.hovered
            ? {
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(1.08)`,
              }
            : undefined
        }
      >
        {/* 3D Orbital Halo & Ambient Aura */}
        <div className="klu-3d-orbit-ring" aria-hidden="true" />
        <div className="klu-3d-glow" aria-hidden="true" />

        {/* Real 3D Z-Extruded Depth Stack */}
        {EXTRUSION_DEPTHS.map((z, idx) => (
          <img
            key={z}
            src="/images/klu-logo.png"
            alt=""
            aria-hidden="true"
            draggable={false}
            className="klu-3d-img klu-3d-extrude"
            style={{
              transform: `translateZ(${z}px)`,
              opacity: 0.45 + idx * 0.1,
            }}
          />
        ))}

        {/* Front Illuminated Crest Layer */}
        <img
          src="/images/klu-logo.png"
          alt="K L University (Deemed to be University)"
          draggable={false}
          className="klu-3d-img klu-3d-front"
        />

        {/* Specular Light Reflection Sweep */}
        <div className="klu-3d-sheen" aria-hidden="true" />
      </div>
    </a>
  );
};

export default KLULogo3D;
