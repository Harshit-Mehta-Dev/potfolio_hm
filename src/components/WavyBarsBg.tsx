interface WavyBarsBgProps {
  isDark?: boolean;
}

const BAR_COUNT = 15;

export function WavyBarsBg({ isDark = false }: WavyBarsBgProps) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        display: 'grid',
        gridTemplateColumns: `repeat(${BAR_COUNT}, 1fr)`,
        alignItems: 'end',
        pointerEvents: 'none',
        zIndex: 0,
        overflow: 'hidden',
      }}
    >
      {Array.from({ length: BAR_COUNT }).map((_, i) => {
        // Symmetric V-wave base height + staggered wavy bounce
        const centerDist = Math.abs(i - Math.floor(BAR_COUNT / 2));
        const baseHeight = 28 + centerDist * 7.5; // 28% at center -> ~80% at edges
        const delay = i * 0.14;

        return (
          <div
            key={i}
            className="wavy-bar"
            style={{
              height: `${baseHeight}%`,
              width: '100%',
              background: isDark
                ? 'linear-gradient(to top, rgba(236, 95, 74, 0.52) 0%, rgba(252, 158, 66, 0.18) 45%, transparent 100%)'
                : 'linear-gradient(to top, rgba(255, 255, 255, 0.55) 0%, rgba(255, 255, 255, 0.22) 48%, transparent 100%)',
              transformOrigin: 'bottom center',
              animationDelay: `${delay}s`,
            }}
          />
        );
      })}
    </div>
  );
}
