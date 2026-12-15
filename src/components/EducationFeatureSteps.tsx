import { useEffect, useRef, useState } from 'react';
import { BookOpen, Laptop, School } from 'lucide-react';
import { GridPulse } from './GridPulse';

const educationSteps = [
  {
    step: '01',
    title: 'Lovely Professional University',
    content: 'Bachelor of Technology · Computer Science and Engineering, specialization in Cloud Computing',
    location: 'Phagwara',
    dates: 'Aug 2023 – Present',
    result: 'CGPA: 6.5+',
    art: 'university',
    artLabel: 'CLOUD COMPUTING',
    icon: Laptop,
  },
  {
    step: '02',
    title: 'Lyallpur Khalsa College',
    content: 'Intermediate',
    location: 'Jalandhar, Punjab',
    dates: 'Mar 2023',
    result: 'Percentage: 70%',
    art: 'college',
    artLabel: 'SENIOR SECONDARY',
    icon: BookOpen,
  },
  {
    step: '03',
    title: 'Dayanand Model School',
    content: 'Matriculation',
    location: 'Jalandhar, Punjab',
    dates: 'Mar 2022',
    result: 'Percentage: 65%',
    art: 'school',
    artLabel: 'FOUNDATION STUDIES',
    icon: School,
  },
];

export function EducationFeatureSteps() {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [typedTitle, setTypedTitle] = useState('');
  const progressRef = useRef(0);
  const step = educationSteps[active];
  const EducationIcon = step.icon;

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const nextProgress = progressRef.current + 2;
      if (nextProgress >= 100) {
        progressRef.current = 0;
        setProgress(0);
        setActive((index) => (index + 1) % educationSteps.length);
      } else {
        progressRef.current = nextProgress;
        setProgress(nextProgress);
      }
    }, 100);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const title = 'Education.';
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) {
      setTypedTitle(title);
      return;
    }

    let length = 0;
    let deleting = false;
    let timeout = 0;
    const tick = () => {
      if (!deleting) {
        length += 1;
        setTypedTitle(title.slice(0, length));
        if (length === title.length) {
          deleting = true;
          timeout = window.setTimeout(tick, 950);
          return;
        }
      } else {
        length -= 1;
        setTypedTitle(title.slice(0, length));
        if (length === 0) {
          deleting = false;
          timeout = window.setTimeout(tick, 500);
          return;
        }
      }
      timeout = window.setTimeout(tick, deleting ? 65 : 105);
    };

    timeout = window.setTimeout(tick, 300);
    return () => window.clearTimeout(timeout);
  }, []);

  const selectStep = (index: number) => {
    progressRef.current = 0;
    setProgress(0);
    setActive(index);
  };

  return (
    <section
      id="education"
      className="education-feature-slide"
      aria-labelledby="education-title"
    >
      <div className="education-feature-wrap">
        <header className="education-feature-heading">
          <span>07 / EDUCATION</span>
          <h2 id="education-title" aria-label="Education.">
            <span className="education-title-measure" aria-hidden="true">Education<span>.</span></span>
            <span className="education-title-typing" aria-hidden="true">
              {typedTitle.endsWith('.') ? typedTitle.slice(0, -1) : typedTitle}
              {typedTitle.endsWith('.') && <span>.</span>}
              <span className="education-title-caret" />
            </span>
          </h2>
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
                  <span className="education-step-meta">{item.location} · {item.dates}</span>
                  <span className="education-step-result">{item.result}</span>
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
            <div className={`education-image-placeholder education-art education-art--${step.art}`}>
              <GridPulse
                className="education-art-pulse"
                cell={22}
                reach={2.4}
                ambient={1}
                maxLit={100}
                avoid=".education-art-index, .education-art-symbol > span, .education-art-copy"
              />
              <div className="education-art-index">ACADEMIC PATH <span>{step.step}</span></div>
              <div className="education-art-symbol" data-code={step.step}>
                <div className="education-art-icon"><EducationIcon aria-hidden="true" /></div>
                <span>{step.artLabel}</span>
              </div>
              <div className="education-art-copy">
              <span className="education-visual-meta">{step.location} · {step.dates}</span>
                <strong>{step.result}</strong>
                <p>{step.content}</p>
              </div>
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
