import { useEffect, useRef } from 'react';
import anime from 'animejs';

interface HandDrawnBoxProps {
  children: React.ReactNode;
}

export function HandDrawnBox({ children }: HandDrawnBoxProps) {
  const boxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;

    // 1. Initial draw-in of the base sketchy border
    anime({
      targets: el.querySelectorAll('.sketch-base'),
      strokeDashoffset: [anime.setDashoffset, 0],
      duration: 1200,
      delay: anime.stagger(150),
      easing: 'easeOutQuart',
    });

    // 2. Continuous looping running-energy stroke around the hand-drawn border
    anime({
      targets: el.querySelector('.sketch-runner'),
      strokeDashoffset: [0, -1720],
      duration: 4200,
      loop: true,
      easing: 'linear',
    });
  }, []);

  return (
    <div
      ref={boxRef}
      style={{
        position: 'relative',
        padding: '2.5rem 2.4rem',
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(8px)',
        borderRadius: '18px',
      }}
    >
      {/* Crazy Hand-Drawn Double Sketchy SVG Border + Looping Runner */}
      <svg
        viewBox="0 0 500 340"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          inset: '-8px',
          width: 'calc(100% + 16px)',
          height: 'calc(100% + 16px)',
          pointerEvents: 'none',
          overflow: 'visible',
        }}
      >
        <path
          className="sketch-base"
          d="M 14 16 Q 130 6 250 14 T 484 12 Q 494 120 486 175 T 488 324 Q 360 332 245 326 T 14 328 Q 6 210 12 165 T 14 16 Z"
          fill="none"
          stroke="rgba(255, 255, 255, 0.45)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className="sketch-base"
          d="M 20 10 Q 160 18 265 9 T 490 19 Q 484 140 492 190 T 481 330 Q 340 322 230 331 T 10 320 Q 15 190 7 140 T 20 10 Z"
          fill="none"
          stroke="rgba(255, 255, 255, 0.3)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Looping running highlight stroke */}
        <path
          className="sketch-runner"
          d="M 14 16 Q 130 6 250 14 T 484 12 Q 494 120 486 175 T 488 324 Q 360 332 245 326 T 14 328 Q 6 210 12 165 T 14 16 Z"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeDasharray="160 1560"
          style={{ filter: 'drop-shadow(0 0 8px rgba(255,255,255,0.85))' }}
        />
      </svg>

      <div style={{ position: 'relative', zIndex: 2 }}>{children}</div>
    </div>
  );
}
