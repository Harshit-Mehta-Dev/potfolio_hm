import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Github, Mail, Phone } from 'lucide-react';

const footerLinks = [
  { label: 'Email', value: 'harshitmehta1012@gmail.com', href: 'mailto:harshitmehta1012@gmail.com', Icon: Mail },
  { label: 'Phone', value: '+91 8283849710', href: 'tel:+918283849710', Icon: Phone },
  { label: 'LinkedIn', value: 'linkedin.com/in/harshit-mehta-107425279', href: 'https://www.linkedin.com/in/harshit-mehta-107425279/', Icon: ArrowUpRight },
  { label: 'GitHub', value: 'github.com/Harshit-Mehta-Dev', href: 'https://github.com/Harshit-Mehta-Dev', Icon: Github },
];

export function StringTieFooter() {
  const footerRef = useRef<HTMLElement | null>(null);
  const [isInView, setIsInView] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;
    const observer = new IntersectionObserver(([entry]) => setIsInView(entry.isIntersecting), { threshold: 0.18 });
    observer.observe(footer);
    return () => observer.disconnect();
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

          <svg className="string-tie-cord" viewBox="0 0 360 260" role="img" aria-label={isOpen ? 'Envelope string untied' : 'Envelope string tied'}>
            <path className="string-tie-cord-shadow" d="M180 34 C180 72 83 62 112 99 C140 135 220 120 246 154 C274 191 202 198 180 226 C156 198 86 187 113 154 C142 119 220 135 248 99 C276 62 180 72 180 34" />
            <path className="string-tie-cord-line" pathLength="1" d="M180 34 C180 72 83 62 112 99 C140 135 220 120 246 154 C274 191 202 198 180 226 C156 198 86 187 113 154 C142 119 220 135 248 99 C276 62 180 72 180 34" />
            <circle className="string-tie-eyelet" cx="180" cy="34" r="27" />
            <circle className="string-tie-eyelet-inner" cx="180" cy="34" r="11" />
            <circle className="string-tie-eyelet" cx="180" cy="226" r="27" />
            <circle className="string-tie-eyelet-inner" cx="180" cy="226" r="11" />
          </svg>
          <button className="string-tie-control string-tie-control-top" type="button" onClick={toggleEnvelope} aria-label={isOpen ? 'Tie the envelope closed' : 'Open the envelope'} title={isOpen ? 'Tie envelope' : 'Open envelope'} />
          <button className="string-tie-control string-tie-control-bottom" type="button" onClick={toggleEnvelope} aria-label={isOpen ? 'Tie the envelope closed' : 'Open the envelope'} title={isOpen ? 'Tie envelope' : 'Open envelope'} />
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
                <text className="string-tie-signature-ink" x="14" y="102">Harshit Mehta</text>
                <path className="string-tie-signature-flourish" pathLength="1" d="M28 119 C160 137 325 129 493 109" />
              </svg>
            </div>
            <div className="string-tie-bottomline">
              <span>HARSHIT MEHTA · CLOUD &amp; SOFTWARE</span>
              <a href="/documents/Harshit-Mehta-CV.pdf" download>Download CV <ArrowUpRight aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
