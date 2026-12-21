export function LiquidGlassDefs() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      style={{
        position: 'fixed',
        width: 0,
        height: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      <defs>
        <filter
          id="real-liquid-glass"
          x="-8%"
          y="-8%"
          width="116%"
          height="116%"
          colorInterpolationFilters="sRGB"
        >
          <feImage
            href="/images/liquid-glass-map.png"
            x="0"
            y="0"
            width="100%"
            height="100%"
            preserveAspectRatio="none"
            result="dispMap"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="dispMap"
            scale="36"
            xChannelSelector="R"
            yChannelSelector="G"
            result="refracted"
          />
          <feComponentTransfer in="refracted" result="boosted">
            <feFuncR type="linear" slope="1.08" intercept="0.01" />
            <feFuncG type="linear" slope="1.06" intercept="0.01" />
            <feFuncB type="linear" slope="1.12" intercept="0.02" />
          </feComponentTransfer>
        </filter>

        <filter
          id="real-liquid-glass-sm"
          x="-6%"
          y="-6%"
          width="112%"
          height="112%"
          colorInterpolationFilters="sRGB"
        >
          <feImage
            href="/images/liquid-glass-map.png"
            x="0"
            y="0"
            width="100%"
            height="100%"
            preserveAspectRatio="none"
            result="dispMapSm"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="dispMapSm"
            scale="18"
            xChannelSelector="R"
            yChannelSelector="G"
            result="refractedSm"
          />
          <feComponentTransfer in="refractedSm">
            <feFuncR type="linear" slope="1.06" />
            <feFuncG type="linear" slope="1.05" />
            <feFuncB type="linear" slope="1.1" />
          </feComponentTransfer>
        </filter>
      </defs>
    </svg>
  );
}
