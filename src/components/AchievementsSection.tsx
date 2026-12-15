import { type CSSProperties, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { WavyBarsBg } from './WavyBarsBg';

interface AchievementsSectionProps {
  isDark: boolean;
}

const placeholders = Array.from({ length: 6 }, (_, index) => index + 1);

export function AchievementsSection({ isDark }: AchievementsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setRevealed(true);
      observer.disconnect();
    }, { threshold: 0.16 });

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="achievements"
      className={`achievements-slide${isDark ? ' achievements-slide-dark' : ''}${revealed ? ' achievements-visible' : ''}`}
      aria-labelledby="achievements-title"
    >
      <WavyBarsBg isDark={isDark} />
      <div className="achievements-content">
        <header className="achievements-heading" data-grid-avoid>
          <span>ACHIEVEMENTS</span>
          <h2 id="achievements-title">Milestones<span>.</span></h2>
          <p>A space for awards, recognition, and memorable moments.</p>
        </header>

        <div className="achievement-grid" aria-label="Milestone placeholders">
          {placeholders.map((number) => (
            <article className="achievement-card" key={number} style={{ '--card-index': number - 1 } as CSSProperties}>
              <div className="achievement-art" aria-hidden="true">
                <span className="achievement-art-index">MILESTONE / {String(number).padStart(2, '0')}</span>
                <div className="achievement-art-mark"><Sparkles size={22} strokeWidth={1.5} /></div>
                <span className="achievement-art-hint">IMAGE TO BE ADDED</span>
              </div>
              <div className="achievement-card-caption">
                <div>
                  <span className="achievement-card-number">0{number}</span>
                  <h3>Milestone {String(number).padStart(2, '0')}</h3>
                </div>
                <ArrowUpRight className="achievement-card-arrow" size={19} aria-hidden="true" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
