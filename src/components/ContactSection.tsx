import { ArrowUpRight, Globe2 } from 'lucide-react';

const contactLinks = [
  {
    label: 'GitHub',
    detail: 'Code, projects, and recent work',
    href: 'https://github.com/Harshit-Mehta-Dev',
  },
  {
    label: 'Previous portfolio',
    detail: 'Browse the earlier portfolio site',
    href: 'https://harshitmehta1012.wixsite.com/webportfolio',
  },
];

export function ContactSection() {
  return (
    <section className="contact-slide" id="contact" aria-labelledby="contact-title">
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
              <a className="contact-link-card" href={link.href} key={link.label} target="_blank" rel="noreferrer">
                <span className="contact-link-number">0{index + 1}</span>
                <span className="contact-link-copy">
                  <strong>{link.label}</strong>
                  <span>{link.detail}</span>
                </span>
                {index === 0 ? <ArrowUpRight aria-hidden="true" /> : <Globe2 aria-hidden="true" />}
              </a>
            ))}
            <p className="contact-slide-note">Direct contact details can be added here when you’re ready to share them.</p>
          </div>
        </div>
        <div className="contact-slide-footer"><span>HARSHIT MEHTA</span><span>THANKS FOR STOPPING BY <span aria-hidden="true">↗</span></span></div>
      </div>
    </section>
  );
}
