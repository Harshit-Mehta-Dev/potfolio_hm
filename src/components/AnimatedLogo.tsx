import { useEffect, useRef } from 'react';
import anime from 'animejs';

interface AnimatedLogoProps {
  isDark: boolean;
  onToggle: () => void;
}

function playMusicalChime(toDark: boolean) {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    // Ascending warm chord for dark mode, descending bright chord for light mode
    const notes = toDark ? [523.25, 659.25, 783.99] : [783.99, 659.25, 523.25];

    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.055);

      gain.gain.setValueAtTime(0.0001, now + i * 0.055);
      gain.gain.exponentialRampToValueAtTime(0.12, now + i * 0.055 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.055 + 0.35);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + i * 0.055);
      osc.stop(now + i * 0.055 + 0.36);
    });
  } catch {
    // Ignore if audio context is blocked
  }
}

export function AnimatedLogo({ isDark, onToggle }: AnimatedLogoProps) {
  const wrapRef = useRef<HTMLButtonElement | null>(null);
  const ringRef = useRef<SVGCircleElement | null>(null);

  useEffect(() => {
    if (wrapRef.current) {
      anime({
        targets: wrapRef.current,
        scale: [0.6, 1],
        opacity: [0, 1],
        duration: 850,
        easing: 'easeOutElastic(1, .6)',
      });
    }

    if (ringRef.current) {
      anime({
        targets: ringRef.current,
        rotate: 360,
        duration: 14000,
        loop: true,
        easing: 'linear',
      });
    }
  }, []);

  const handleClick = () => {
    playMusicalChime(!isDark);
    if (wrapRef.current) {
      anime({
        targets: wrapRef.current,
        scale: [1, 0.86, 1.16, 1],
        rotate: [0, -12, 10, 0],
        duration: 550,
        easing: 'easeOutElastic(1, .55)',
      });
    }
    onToggle();
  };

  const handleMouseEnter = () => {
    if (!wrapRef.current) return;
    anime({
      targets: wrapRef.current,
      scale: [1, 1.12, 1.06],
      duration: 400,
      easing: 'easeOutQuad',
    });
  };

  const handleMouseLeave = () => {
    if (!wrapRef.current) return;
    anime({
      targets: wrapRef.current,
      scale: 1,
      duration: 300,
      easing: 'easeOutQuad',
    });
  };

  return (
    <button
      ref={wrapRef}
      type="button"
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      style={{
        position: 'relative',
        width: '48px',
        height: '48px',
        padding: 0,
        border: 'none',
        background: 'transparent',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
      }}
    >
      {/* Rotating dashed halo ring */}
      <svg
        width="54"
        height="54"
        viewBox="0 0 54 54"
        style={{
          position: 'absolute',
          inset: '-3px',
          pointerEvents: 'none',
        }}
      >
        <circle
          ref={ringRef}
          cx="27"
          cy="27"
          r="25"
          fill="none"
          stroke={isDark ? '#FC9E42' : 'rgba(255, 255, 255, 0.78)'}
          strokeWidth="1.6"
          strokeDasharray="6 5"
          style={{ transformOrigin: '27px 27px', transition: 'stroke 0.35s ease' }}
        />
      </svg>

      {/* Portrait Avatar */}
      <img
        src="/hm-avatar.jpg?v=ed89ea8"
        alt="Harshit Mehta"
        loading="eager"
        fetchPriority="high"
        decoding="async"
        style={{
          width: '44px',
          height: '44px',
          borderRadius: '50%',
          objectFit: 'cover',
          objectPosition: 'center 20%',
          border: `2px solid ${isDark ? '#FB7B52' : '#FFFFFF'}`,
          boxShadow: isDark
            ? '0 0 18px rgba(251, 123, 82, 0.5)'
            : '0 8px 20px rgba(0, 0, 0, 0.22)',
          transition: 'border-color 0.35s ease, box-shadow 0.35s ease',
        }}
      />
    </button>
  );
}
