import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { WavyBarsBg } from './WavyBarsBg';

interface AchievementsSectionProps {
  isDark: boolean;
}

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
      <div className="achievement-wave"><WavyBarsBg isDark={isDark} /></div>
      <div className="achievements-content">
        <header className="achievements-heading" data-grid-avoid>
          <span>ACHIEVEMENTS</span>
          <h2 id="achievements-title">Milestones<span>.</span></h2>
          <p>Research, recognition, and ideas built to make a difference.</p>
        </header>

        <article className="achievement-feature">
          <figure className="achievement-photo">
            <img
              src="/achievements/lpu-young-innovator-award.jpg"
              alt="Young Innovator award trophy at a Lovely Professional University event"
              loading="lazy"
              decoding="async"
            />
            <figcaption>Lovely Professional University · School of Computer Science &amp; Engineering</figcaption>
          </figure>

          <div className="achievement-story">
            <p className="achievement-kicker">RESEARCH &amp; INNOVATION <span>01</span></p>
            <h3>Young Innovator Award</h3>
            <p className="achievement-lead">
              Recognized by LPU for research and development work focused on safer digital communication.
            </p>

            <dl className="achievement-facts">
              <div>
                <dt>Patent research</dt>
                <dd>AI-powered real-time detection of voice-call phishing attacks.</dd>
              </div>
              <div>
                <dt>Problem addressed</dt>
                <dd>Detecting and blocking social-engineering voice attacks to help reduce cyber fraud.</dd>
              </div>
              <div>
                <dt>Focus</dt>
                <dd>Turning applied research into practical protection for everyday communication.</dd>
              </div>
            </dl>

            <a
              className="achievement-link"
              href="https://ai-voice-phishing-detect-7fuma8s.gamma.site/"
              target="_blank"
              rel="noreferrer"
            >
              View research overview <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
