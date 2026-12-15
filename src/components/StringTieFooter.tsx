import { useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight, Github, Mail, Phone } from 'lucide-react';

const footerLinks = [
  { label: 'Email', value: 'harshitmehta1012@gmail.com', href: 'mailto:harshitmehta1012@gmail.com', Icon: Mail },
  { label: 'Phone', value: '+91 8283849710', href: 'tel:+918283849710', Icon: Phone },
  { label: 'LinkedIn', value: 'linkedin.com/in/harshit-mehta-107425279', href: 'https://www.linkedin.com/in/harshit-mehta-107425279/', Icon: ArrowUpRight },
  { label: 'GitHub', value: 'github.com/Harshit-Mehta-Dev', href: 'https://github.com/Harshit-Mehta-Dev', Icon: Github },
];

export function StringTieFooter() {
  const footerRef = useRef<HTMLElement | null>(null);
  const signatureTextRef = useRef<SVGTextElement | null>(null);
  const [isInView, setIsInView] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;
    const observer = new IntersectionObserver(([entry]) => setIsInView(entry.isIntersecting), { threshold: 0.18 });
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const signatureText = signatureTextRef.current;
    if (!signatureText) return;
    const length = signatureText.getComputedTextLength();
    if (length > 0) {
      signatureText.style.setProperty('--signature-length', String(length));
      signatureText.style.strokeDasharray = String(length);
      signatureText.style.strokeDashoffset = String(length);
    }
  }, []);

  const toggleEnvelope = () => setIsOpen((open) => !open);

  return (
    <>
      <div className="string-tie-intro relative w-full" aria-label="Portfolio closing note">
        <div className="string-tie-intro-inner">
          <p className="string-tie-meta">PORTFOLIO · 2026 · SELECTED WORK</p>
          <h2>That’s the whole story — the brief, the work, and what we shipped.</h2>
          <p className="string-tie-prompt">Keep scrolling. The envelope ties itself as it arrives; use either blue button to open it again.</p>
          <div className="string-tie-rule" />
        </div>
      </div>

      <footer ref={footerRef} className={`string-tie-footer relative w-full${isInView ? ' is-in-view' : ''}${isOpen ? ' is-open' : ''}`}>
        <div className="string-tie-envelope relative w-full overflow-hidden" aria-label="Animated contact envelope">
          <div className="string-tie-paper">
            <p className="string-tie-paper-kicker">A NOTE TO CLOSE</p>
            <h2>Thank You <em>for stopping by.</em></h2>
            <div className="string-tie-tapes" aria-label="Looking forward to connect with you">
              <span>Looking forward to</span>
              <span>Connect with you!</span>
            </div>
            <p className="string-tie-paper-note">Have a project or an idea in mind? I’d be glad to hear about it.</p>
          </div>

          <div className="string-tie-fasteners" role="group" aria-label="Envelope tie controls">
            <svg className="string-tie-cord" viewBox="0 0 280 380" role="img" aria-label={isOpen ? 'Envelope string untied' : 'Envelope string tied'}>
              <defs>
                <radialGradient id="tie-button-blue" cx="34%" cy="28%" r="78%">
                  <stop offset="0%" stopColor="#66b7ff" />
                  <stop offset="48%" stopColor="#2585df" />
                  <stop offset="100%" stopColor="#0753a9" />
                </radialGradient>
                <radialGradient id="tie-grommet" cx="35%" cy="25%" r="80%">
                  <stop offset="0%" stopColor="#f5f7fc" />
                  <stop offset="55%" stopColor="#8a96ae" />
                  <stop offset="100%" stopColor="#30384b" />
                </radialGradient>
                <pattern id="tie-button-grain" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
                  <path d="M0 0V7 M3.5 0V7" stroke="#d7ecff" strokeOpacity=".12" strokeWidth=".7" />
                </pattern>
                <filter id="tie-button-shadow" x="-35%" y="-35%" width="170%" height="180%">
                  <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#030711" floodOpacity=".35" />
                </filter>
              </defs>
              <path className="string-tie-cord-shadow" d="M238 17 C211 27 190 46 177 59 C165 72 170 93 155 108 C135 129 100 139 100 165 C100 190 133 202 151 220 C171 240 163 259 146 277 C127 296 117 312 126 331 C135 349 164 353 171 330 C179 304 148 292 132 275 C110 252 123 228 147 208 C170 189 176 163 157 143 C140 125 117 117 119 94 C121 70 146 58 165 69 C181 79 181 98 169 112" />
              <path className="string-tie-cord-line" pathLength="1" d="M238 17 C211 27 190 46 177 59 C165 72 170 93 155 108 C135 129 100 139 100 165 C100 190 133 202 151 220 C171 240 163 259 146 277 C127 296 117 312 126 331 C135 349 164 353 171 330 C179 304 148 292 132 275 C110 252 123 228 147 208 C170 189 176 163 157 143 C140 125 117 117 119 94 C121 70 146 58 165 69 C181 79 181 98 169 112" />
              <path className="string-tie-cord-highlight" pathLength="1" d="M238 17 C211 27 190 46 177 59 C165 72 170 93 155 108 C135 129 100 139 100 165 C100 190 133 202 151 220 C171 240 163 259 146 277 C127 296 117 312 126 331 C135 349 164 353 171 330 C179 304 148 292 132 275 C110 252 123 228 147 208 C170 189 176 163 157 143 C140 125 117 117 119 94 C121 70 146 58 165 69 C181 79 181 98 169 112" />
              {[{ y: 75, id: 'top' }, { y: 281, id: 'bottom' }].map(({ y, id }) => (
                <g className="string-tie-button" key={id} filter="url(#tie-button-shadow)">
                  <circle cx="140" cy={y} r="73" fill="url(#tie-button-blue)" stroke="#9fcfff" strokeWidth="3" />
                  <circle cx="140" cy={y} r="68" fill="url(#tie-button-grain)" />
                  <circle cx="140" cy={y} r="56" fill="none" stroke="#74baff" strokeOpacity=".38" strokeWidth="2" />
                  <circle cx="140" cy={y} r="43" fill="none" stroke="#123f84" strokeOpacity=".72" strokeWidth="3" />
                  <circle cx="140" cy={y} r="35" fill="url(#tie-grommet)" stroke="#c8d0df" strokeWidth="2" />
                  <circle cx="140" cy={y} r="25" fill="#192238" stroke="#54617a" strokeWidth="4" />
                  <circle cx="140" cy={y} r="15" fill="#05080f" stroke="#acb8cf" strokeWidth="3" />
                  <circle cx="135" cy={y - 6} r="5" fill="#f8fbff" fillOpacity=".74" />
                </g>
              ))}
            </svg>
            <button className="string-tie-control string-tie-control-top" type="button" onClick={toggleEnvelope} aria-label={isOpen ? 'Tie the envelope closed' : 'Open the envelope'} title={isOpen ? 'Tie envelope' : 'Open envelope'} />
            <button className="string-tie-control string-tie-control-bottom" type="button" onClick={toggleEnvelope} aria-label={isOpen ? 'Tie the envelope closed' : 'Open the envelope'} title={isOpen ? 'Tie envelope' : 'Open envelope'} />
          </div>
        </div>

        <div className="string-tie-details">
          <div className="string-tie-details-inner">
            <div className="string-tie-contact-list">
              {footerLinks.map(({ label, value, href, Icon }) => (
                <a href={href} key={label} target={href.startsWith('https:') ? '_blank' : undefined} rel={href.startsWith('https:') ? 'noreferrer' : undefined}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                  <Icon aria-hidden="true" />
                </a>
              ))}
            </div>
            <div className="string-tie-signoff">
              <p>Warm regards,</p>
              <svg className="string-tie-signature" viewBox="0 0 540 145" role="img" aria-label="Harshit Mehta, handwritten sign-off">
                <text ref={signatureTextRef} className="string-tie-signature-ink" x="14" y="102">Harshit Mehta</text>
                <path className="string-tie-signature-flourish" pathLength="1" d="M28 119 C160 137 325 129 493 109" />
              </svg>
            </div>
            <div className="string-tie-bottomline">
              <span>HARSHIT MEHTA · CLOUD &amp; SOFTWARE</span>
              <a
                className="string-tie-back-top"
                href="#home"
                onClick={(event) => {
                  event.preventDefault();
                  const scrollArea = document.querySelector<HTMLElement>('.page-scroll');
                  if (scrollArea) {
                    scrollArea.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
                  }
                }}
              >
                Back to top <ArrowUp aria-hidden="true" />
                <svg className="string-tie-back-top-outline" aria-hidden="true">
                  <rect className="scroll-pill-dash" x="1" y="1" width="calc(100% - 2px)" height="calc(100% - 2px)" rx="20" ry="20" fill="none" stroke="#f0c579" strokeWidth="1.5" strokeDasharray="6 5" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
