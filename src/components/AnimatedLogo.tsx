import { useEffect, useRef } from 'react';
import anime from 'animejs';

export function AnimatedLogo() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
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

  const handleMouseEnter = () => {
    if (!wrapRef.current) return;
    anime({
      targets: wrapRef.current,
      scale: [1, 1.15, 1.06],
      rotate: [0, -6, 4, 0],
      duration: 600,
      easing: 'easeOutElastic(1, .55)',
    });
  };

  const handleMouseLeave = () => {
    if (!wrapRef.current) return;
    anime({
      targets: wrapRef.current,
      scale: 1,
      duration: 350,
      easing: 'easeOutQuad',
    });
  };

  return (
    <div
      ref={wrapRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        position: 'relative',
        width: '48px',
        height: '48px',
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
          stroke="rgba(255, 255, 255, 0.75)"
          strokeWidth="1.6"
          strokeDasharray="6 5"
          style={{ transformOrigin: '27px 27px' }}
        />
      </svg>

      {/* Portrait Avatar */}
      <img
        src="/hm-avatar.jpg"
        alt="Harshit Mehta"
        style={{
          width: '44px',
          height: '44px',
          borderRadius: '50%',
          objectFit: 'cover',
          objectPosition: 'center 20%',
          border: '2px solid #FFFFFF',
          boxShadow: '0 8px 20px rgba(0, 0, 0, 0.22)',
        }}
      />
    </div>
  );
}
