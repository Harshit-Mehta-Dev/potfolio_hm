import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, GraduationCap } from 'lucide-react';

const educationSteps = [
  { step: '01', title: 'Education entry one', content: 'Institution, qualification, and study dates will appear here.', stamp: '01 / ACADEMIC RECORD' },
  { step: '02', title: 'Education entry two', content: 'Add another school, college, or learning program when ready.', stamp: '02 / ACADEMIC RECORD' },
  { step: '03', title: 'Education entry three', content: 'Additional education details can be added to this timeline.', stamp: '03 / ACADEMIC RECORD' },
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
      setProgress(Math.min(100, (timerRef.current / 60) * 100));
      if (timerRef.current >= 60) {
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
    <section id="education" className="education-feature-slide" aria-labelledby="education-title" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false); }}>
      <div className="education-feature-wrap">
        <header className="education-feature-heading">
          <span>07 / EDUCATION</span>
          <h2 id="education-title">Education<span>.</span></h2>
          <p>A record of learning, study, and growth.</p>
        </header>

        <div className="education-feature-grid">
          <div className="education-step-list" role="tablist" aria-label="Education entries">
            {educationSteps.map((item, index) => (
              <button key={item.step} className={`education-step${active === index ? ' is-active' : ''}`} type="button" role="tab" aria-selected={active === index} aria-controls="education-record" onClick={() => selectStep(index)}>
                <span className="education-step-number">{active > index ? '✓' : item.step}</span>
                <span className="education-step-copy"><strong>{item.title}</strong><span>{item.content}</span></span>
                <span className="education-step-progress" aria-hidden="true"><span style={{ width: active === index ? `${progress}%` : active > index ? '100%' : '0%' }} /></span>
              </button>
            ))}
          </div>

          <div className="education-visual" id="education-record" role="tabpanel" aria-live="polite" key={step.step}>
            <div className="education-paper">
              <div className="education-paper-top"><span>{step.stamp}</span><span>{step.step} / 03</span></div>
              <div className="education-paper-mark"><GraduationCap strokeWidth={1.25} /></div>
              <span className="education-paper-kicker">ACADEMIC RECORD</span>
              <h3>{step.title}</h3>
              <p>{step.content}</p>
              <div className="education-paper-rule" />
              <div className="education-paper-footer"><span>INSTITUTION</span><span>DATES</span></div>
              <div className="education-paper-placeholder"><i /><i /><i /></div>
            </div>
            <span className="education-visual-index">EDUCATION · {step.step}</span>
          </div>
        </div>

        <div className="education-feature-controls" aria-label="Education slideshow controls">
          <span>{String(active + 1).padStart(2, '0')} / {String(educationSteps.length).padStart(2, '0')}</span>
          <div>{educationSteps.map((item, index) => <button key={item.step} type="button" aria-label={`Show education entry ${index + 1}`} aria-pressed={active === index} onClick={() => selectStep(index)} />)}</div>
          <button className="education-next" type="button" aria-label="Next education entry" onClick={() => selectStep((active + 1) % educationSteps.length)}><ArrowUpRight size={18} /></button>
        </div>
      </div>
    </section>
  );
}
