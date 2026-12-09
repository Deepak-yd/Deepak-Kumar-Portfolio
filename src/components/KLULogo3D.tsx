import { useRef, useState } from 'react';

interface KLULogo3DProps {
  href?: string;
}

/**
 * Interactive 3D extruded KL University crest & faceted monogram for the center navbar slot.
 * Renders stacked Z-depth layers with cursor-reactive 3D tilt, ambient float, and specular sweep.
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
      rx: Number((-ny * 26).toFixed(2)),
      ry: Number((nx * 30).toFixed(2)),
      hovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, hovered: false });
  };

  const renderCrestSvg = (mode: 'extrude' | 'front') => {
    const isExtrude = mode === 'extrude';
    const gearFill = isExtrude ? '#2e0b16' : 'url(#kluGearMetal)';
    const klMain = isExtrude ? '#52060f' : 'url(#kluRedPrimary)';
    const klDark = isExtrude ? '#3a040a' : 'url(#kluRedShadow)';
    const klLight = isExtrude ? '#680814' : 'url(#kluRedHighlight)';
    const ringStroke = isExtrude ? '#52060f' : '#e11d38';
    const subFill = isExtrude ? 'transparent' : '#dcd6e8';

    return (
      <svg
        viewBox="0 0 218 82"
        className="klu-3d-svg"
        aria-hidden={isExtrude ? 'true' : undefined}
        role={isExtrude ? undefined : 'img'}
      >
        {!isExtrude && (
          <defs>
            <linearGradient id="kluGearMetal" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f3effa" />
              <stop offset="45%" stopColor="#b9b0cb" />
              <stop offset="100%" stopColor="#6f6684" />
            </linearGradient>
            <linearGradient id="kluRedPrimary" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff3b47" />
              <stop offset="50%" stopColor="#df1422" />
              <stop offset="100%" stopColor="#a30a15" />
            </linearGradient>
            <linearGradient id="kluRedHighlight" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ff6b74" />
              <stop offset="100%" stopColor="#e61927" />
            </linearGradient>
            <linearGradient id="kluRedShadow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#b80e1a" />
              <stop offset="100%" stopColor="#6e050d" />
            </linearGradient>
          </defs>
        )}

        {/* Left Engineering Cogwheel Seal */}
        <g transform="translate(36, 33)">
          {/* 14 Gear Teeth */}
          {Array.from({ length: 14 }).map((_, i) => (
            <rect
              key={i}
              x="-4.1"
              y="-28.5"
              width="8.2"
              height="7"
              rx="1.2"
              fill={gearFill}
              transform={`rotate(${(i * 360) / 14})`}
            />
          ))}
          {/* Outer Metallic Gear Rim */}
          <circle r="23.5" fill={gearFill} />
          <circle r="19" fill="#0d0912" />
          {/* Crimson Seal Ring */}
          <circle
            r="16.2"
            fill="none"
            stroke={ringStroke}
            strokeWidth="3.2"
          />
          {/* Inner Crest: Sun, Spire, & Industrial Pillars */}
          <circle r="12.6" fill={isExtrude ? '#20060d' : '#120d1a'} />
          {!isExtrude && (
            <g fill="#ebe6f5">
              {/* Rising Sun / Orbit Node */}
              <circle cx="4.8" cy="-5.8" r="2.2" fill="#ff4d58" />
              {/* Campus Tower / Antenna */}
              <path d="M-5.5 7 L-5.5 -4 L-3.2 -7.5 L-1 -4 L-1 7 Z" opacity="0.92" />
              {/* Engineering Arch / Knowledge Roof */}
              <path d="M0.5 7 L0.5 0 L8 -2.5 L8 7 Z" opacity="0.86" />
              {/* Horizontal Horizon Base */}
              <rect x="-8.5" y="6.8" width="17" height="1.6" rx="0.8" fill="#c2a4ff" />
            </g>
          )}
        </g>

        {/* Giant Faceted 3D "KL" Monogram */}
        <g transform="translate(74, 6)">
          {/* K Left Vertical Stem */}
          <polygon points="0,0 17,0 17,51 0,51" fill={klMain} />
          <polygon points="0,0 17,0 17,15 0,25" fill={klLight} opacity="0.92" />
          <polygon points="0,33 17,22 17,51 0,51" fill={klDark} opacity="0.82" />

          {/* K Upper Diagonal Arm */}
          <polygon points="17,20 42,0 64,0 29,26" fill={klLight} />
          <polygon points="17,20 29,26 64,0 48,0" fill={klMain} opacity="0.72" />

          {/* K Lower Diagonal Leg */}
          <polygon points="17,26 29,21 66,51 44,51" fill={klMain} />
          <polygon points="29,21 66,51 54,51 23,26" fill={klDark} opacity="0.88" />

          {/* L Vertical Stem (Beveled to meet K edge) */}
          <polygon points="71,0 89,0 89,37 71,37" fill={klDark} />
          <polygon points="71,0 89,0 71,19" fill={klMain} />

          {/* L Horizontal Base */}
          <polygon points="71,37 132,37 119,51 71,51" fill={klMain} />
          <polygon points="71,37 132,37 125,44 71,44" fill={klLight} opacity="0.88" />
        </g>

        {/* "(DEEMED TO BE UNIVERSITY)" crisp metallic lettering */}
        {!isExtrude && (
          <text
            x="109"
            y="74"
            textAnchor="middle"
            fill={subFill}
            fontFamily="var(--font-display), 'Syne', sans-serif"
            fontSize="9.1"
            fontWeight="700"
            letterSpacing="2.35"
          >
            (DEEMED TO BE UNIVERSITY)
          </text>
        )}
      </svg>
    );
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
        className={`klu-3d-card ${tilt.hovered ? 'is-hovered' : ''}`}
        style={
          tilt.hovered
            ? {
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(1.06)`,
              }
            : undefined
        }
      >
        {/* Back Ambient Glow Pedestal */}
        <div className="klu-3d-glow" />

        {/* Deep Extruded Depth Layers */}
        <div className="klu-3d-layer klu-3d-layer-back" aria-hidden="true">
          {renderCrestSvg('extrude')}
        </div>
        <div className="klu-3d-layer klu-3d-layer-mid" aria-hidden="true">
          {renderCrestSvg('extrude')}
        </div>

        {/* Crisp Front Sculpted 3D Crest */}
        <div className="klu-3d-layer klu-3d-layer-front">
          {renderCrestSvg('front')}
        </div>

        {/* Specular Light Sheen Overlay */}
        <div className="klu-3d-sheen" aria-hidden="true" />
      </div>
    </a>
  );
};

export default KLULogo3D;
