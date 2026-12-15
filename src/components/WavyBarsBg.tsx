interface WavyBarsBgProps {
  isDark?: boolean;
}

const BAR_COUNT = 31;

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
        // A subtle full-width wave with staggered bar motion.
        const wave = Math.sin((i / (BAR_COUNT - 1)) * Math.PI * 2);
        const baseHeight = 48 + wave * 13;
        const delay = i * 0.07;

        return (
          <div
            key={i}
            className="wavy-bar"
            style={{
              height: `${baseHeight}%`,
              width: '100%',
              background: isDark
                ? 'linear-gradient(to top, rgba(131, 215, 234, 0.2) 0%, rgba(131, 215, 234, 0.06) 48%, transparent 100%)'
                : 'linear-gradient(to top, rgba(227, 239, 251, 0.16) 0%, rgba(227, 239, 251, 0.04) 48%, transparent 100%)',
              transformOrigin: 'bottom center',
              animationDelay: `${delay}s`,
            }}
          />
        );
      })}
    </div>
  );
}
