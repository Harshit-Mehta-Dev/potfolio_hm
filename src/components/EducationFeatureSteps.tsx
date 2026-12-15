import { useEffect, useRef, useState } from 'react';
import { GraduationCap } from 'lucide-react';

const educationSteps = [
  { step: '01', title: 'Education entry one', content: 'Institution, qualification, and study dates will appear here.' },
  { step: '02', title: 'Education entry two', content: 'Add another school, college, or learning program when ready.' },
  { step: '03', title: 'Education entry three', content: 'Additional education details can be added to this timeline.' },
];

export function EducationFeatureSteps() {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef(0);
  const step = educationSteps[active];

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      timerRef.current += 1;
      setProgress((timerRef.current / 50) * 100);
      if (timerRef.current >= 50) {
        timerRef.current = 0;
        setProgress(0);
        setActive((index) => (index + 1) % educationSteps.length);
      }
    }, 100);
    return () => window.clearInterval(timer);
  }, [paused, active]);

  const selectStep = (index: number) => {
    timerRef.current = 0;
    setProgress(0);
    setActive(index);
  };

  return (
    <section
      id="education"
      className="education-feature-slide"
      aria-labelledby="education-title"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false); }}
    >
      <div className="education-feature-wrap">
        <header className="education-feature-heading">
          <span>07 / EDUCATION</span>
          <h2 id="education-title">Education<span>.</span></h2>
          <p>A record of learning, study, and growth.</p>
        </header>

        <div className="education-feature-grid">
          <div className="education-step-list" role="tablist" aria-label="Education entries">
            {educationSteps.map((item, index) => (
              <button
                key={item.step}
                id={`education-tab-${index}`}
                className={`education-step${active === index ? ' is-active' : ''}`}
                type="button"
                role="tab"
                aria-selected={active === index}
                aria-controls="education-panel"
                onClick={() => selectStep(index)}
                onKeyDown={(event) => {
                  let next = index;
                  if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % educationSteps.length;
                  else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + educationSteps.length) % educationSteps.length;
                  else if (event.key === 'Home') next = 0;
                  else if (event.key === 'End') next = educationSteps.length - 1;
                  else return;
                  event.preventDefault();
                  selectStep(next);
                  event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
                }}
              >
                <span className="education-step-number" aria-hidden="true">{index < active ? '✓' : index + 1}</span>
                <span className="education-step-copy">
                  <strong>{item.title}</strong>
                  <span>{item.content}</span>
                  <span className="education-step-progress" aria-hidden="true"><span style={{ width: index === active ? `${progress}%` : index < active ? '100%' : '0%' }} /></span>
                </span>
              </button>
            ))}
          </div>

          <div
            key={step.step}
            id="education-panel"
            className="education-visual"
            role="tabpanel"
            aria-labelledby={`education-tab-${active}`}
          >
            <div className="education-image-placeholder" aria-label="Education image placeholder">
              <GraduationCap aria-hidden="true" />
              <span>Education image</span>
            </div>
            <div className="education-visual-caption">
              <span>{step.step} / {String(educationSteps.length).padStart(2, '0')}</span>
              <strong>{step.title}</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
