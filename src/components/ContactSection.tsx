import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, FileDown, Globe2, Mail, Phone } from 'lucide-react';
import { StringTieFooter } from './StringTieFooter';

const contactLinks = [
  {
    label: 'GitHub',
    detail: 'Code, projects, and recent work',
    href: 'https://github.com/Harshit-Mehta-Dev',
  },
  {
    label: 'LinkedIn',
    detail: 'Connect and follow my professional updates',
    href: 'https://www.linkedin.com/in/harshit-mehta-107425279/',
  },
  {
    label: 'Email',
    detail: 'harshitmehta1012@gmail.com',
    href: 'mailto:harshitmehta1012@gmail.com',
  },
  {
    label: 'Call me',
    detail: '+91 8283849710',
    href: 'tel:+918283849710',
  },
  {
    label: 'Previous portfolio',
    detail: 'Browse the earlier portfolio site',
    href: 'https://harshitmehta1012.wixsite.com/webportfolio',
  },
  {
    label: 'Download my CV',
    detail: 'Résumé · PDF',
    href: '/documents/Harshit-Mehta-CV.pdf',
  },
];

export function ContactSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (!('IntersectionObserver' in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting);
    }, { threshold: 0.15 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className={`contact-slide${isVisible ? ' is-visible' : ''}`} id="contact" aria-labelledby="contact-title">
      <div className="contact-slide-inner">
        <div className="contact-slide-kicker"><span>08 / CONTACT</span><span>OPEN CHANNEL</span></div>
        <div className="contact-slide-grid">
          <div className="contact-slide-intro">
            <p className="contact-slide-overline">CLOUD · SOFTWARE · COLLABORATION</p>
            <h2 id="contact-title">Let’s talk<span>.</span></h2>
            <p className="contact-slide-lead">
              Have a project, an idea, or a cloud challenge to work through? Find me through one of these channels.
            </p>
          </div>

          <div className="contact-links" aria-label="Contact and portfolio links">
            {contactLinks.map((link, index) => (
              <a className="contact-link-card" href={link.href} key={link.label} target={link.href.startsWith('https:') ? '_blank' : undefined} rel={link.href.startsWith('https:') ? 'noreferrer' : undefined} download={link.href.endsWith('.pdf') ? 'Harshit-Mehta-CV.pdf' : undefined}>
                <span className="contact-link-number">0{index + 1}</span>
                <span className="contact-link-copy">
                  <strong>{link.label}</strong>
                  <span>{link.detail}</span>
                </span>
                {link.href.startsWith('mailto:') ? <Mail aria-hidden="true" /> : link.href.startsWith('tel:') ? <Phone aria-hidden="true" /> : link.href.endsWith('.pdf') ? <FileDown aria-hidden="true" /> : index === 4 ? <Globe2 aria-hidden="true" /> : <ArrowUpRight aria-hidden="true" />}
              </a>
            ))}
          </div>
        </div>
        <div className="contact-slide-footer"><span>HARSHIT MEHTA</span><span>THANKS FOR STOPPING BY <span aria-hidden="true">↗</span></span></div>
      </div>
      <StringTieFooter />
    </section>
  );
}
