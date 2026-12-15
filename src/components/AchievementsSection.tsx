import { useEffect, useRef } from 'react';
import { ArrowUpRight, AudioLines, BadgeCheck, BrainCircuit, BookOpen, Cloud, Code2, Cpu, Database, GitBranch, Globe, Lock, Network, ShieldCheck, Sparkles, Terminal, Users, Zap } from 'lucide-react';
import { WavyBarsBg } from './WavyBarsBg';

interface AchievementsSectionProps {
  isDark: boolean;
}

const achievements = [
  {
    number: '01',
    stickers: [
      { label: 'VOICE AI', Icon: AudioLines },
      { label: 'PROTECTED', Icon: ShieldCheck },
      { label: 'PATENT', Icon: BadgeCheck },
      { label: 'RESEARCH', Icon: BookOpen },
      { label: 'SECURE COMMS', Icon: Lock },
    ],
    category: 'RESEARCH & INNOVATION',
    title: 'Young Innovator Award',
    lead: 'Recognized by LPU for research and development work focused on safer digital communication.',
    image: '/achievements/lpu-young-innovator-award.jpg',
    imageAlt: 'Young Innovator award trophy at a Lovely Professional University event',
    caption: 'Lovely Professional University · School of Computer Science & Engineering',
    facts: [
      ['Patent research', 'AI-powered real-time detection of voice-call phishing attacks.'],
      ['Problem addressed', 'Detecting and blocking social-engineering voice attacks to help reduce cyber fraud.'],
      ['Focus', 'Turning applied research into practical protection for everyday communication.'],
    ],
    link: 'https://ai-voice-phishing-detect-7fuma8s.gamma.site/',
    linkLabel: 'View research overview',
  },
  {
    number: '02',
    stickers: [
      { label: '36H SPRINT', Icon: Zap },
      { label: 'TEAM BUILD', Icon: Users },
      { label: 'CODE', Icon: Code2 },
      { label: 'COMMUNITY', Icon: Network },
      { label: 'PROTOTYPE', Icon: Cpu },
    ],
    category: 'GOOGLE DEVCREATE HACKATHON',
    title: 'Build for Future',
    lead: 'With Team Chaos Crew, developed a community-focused prototype for the Education & E-learning track during a 36-hour sprint.',
    image: '/achievements/google-devcreate-hackathon-certificate.jpg',
    imageAlt: 'Certificate of participation awarded to Harshit Mehta for the Google DevCreate Hackathon Build for Future',
    caption: 'Certificate of Participation · Google Developer Groups Jalandhar',
    facts: [
      ['Track', 'Education & E-learning, with a focus on community impact and user-centered design.'],
      ['Sprint', 'Built a functional prototype from scratch in 36 hours.'],
      ['Collaboration', 'Refined the product and architecture with teammates and mentors.'],
    ],
    link: 'https://www.linkedin.com/feed/update/urn:li:activity:7187037395844829185/',
    linkLabel: 'View LinkedIn post',
  },
  {
    number: '03',
    stickers: [
      { label: 'GEMINI', Icon: BrainCircuit },
      { label: 'FIREBASE', Icon: Database },
      { label: 'DEVFEST', Icon: GitBranch },
      { label: 'CLOUD RUN', Icon: Cloud },
      { label: 'GENAI', Icon: Sparkles },
    ],
    category: 'GOOGLE DEVFEST 2025 · JALANDHAR',
    title: 'Insights & Learning',
    lead: 'Explored current approaches to building safer, more capable AI applications across Google’s developer ecosystem.',
    images: [
      {
        src: '/achievements/devfest-jalandhar-portrait.jpg',
        alt: 'Harshit at the DevFest Jalandhar 2025 event backdrop',
        caption: 'DevFest Jalandhar · 2025',
      },
      {
        src: '/achievements/devfest-jalandhar-venue.jpg',
        alt: 'DevFest Jalandhar 2025 auditorium and stage',
        caption: 'Event venue',
      },
      {
        src: '/achievements/devfest-jalandhar-tshirt.jpg',
        alt: 'DevFest Jalandhar 2025 event T-shirt with Google Developer Groups branding',
        caption: 'DevFest Jalandhar T-shirt',
      },
    ],
    facts: [
      ['Gemini & GenAI', 'Explored Gemini 3 and building and scaling generative AI applications with Google Cloud Run.'],
      ['AI for operations', 'Studied ChatYourOps and Grafana AI Agents for monitoring and operational workflows.'],
      ['Intelligent apps', 'Analyzed agentic application patterns with Firebase AI and Flutter.'],
      ['Safety', 'Focused on safety layers and best practices for modern AI systems.'],
      ['Agent frameworks', 'Gained practical knowledge of building AI agents with PydanticAI and Gemini.'],
    ],
    link: 'https://www.linkedin.com/feed/update/urn:li:activity:7400552146372476929/',
    linkLabel: 'View DevFest post and event photos',
  },
  {
    number: '04',
    stickers: [
      { label: 'AWS CLOUD', Icon: Cloud },
      { label: 'CLOUD LAB', Icon: Terminal },
      { label: 'COMPUTE', Icon: Cpu },
      { label: 'NETWORK', Icon: Globe },
      { label: 'SECURITY', Icon: Lock },
    ],
    category: 'AWS STUDENT COMMUNITY DAY · WORKSHOP',
    title: 'AWS Student Community Day',
    lead: 'Joined a hands-on AWS community workshop in Jalandhar, learning from cloud practitioners and connecting with fellow developers.',
    images: [
      {
        src: '/achievements/aws-student-community-day-badge.jpg',
        alt: 'AWS Student Community Day Jalandhar 2025 attendee badge and event lanyard',
        caption: 'AWS Student Community Day · Jalandhar 2025',
      },
      {
        src: '/achievements/aws-student-community-day-workshop.jpg',
        alt: 'Participants attending an AWS Student Community Day workshop',
        caption: 'Workshop session',
      },
    ],
    facts: [
      ['Hands-on training', 'Participated in technical tracks focused on modern AWS cloud services.'],
      ['Cloud insights', 'Learned from AWS Cloud Captains and industry practitioners.'],
      ['Community', 'Connected with a community of 700+ developers and discussed DevOps and AI trends.'],
      ['Best practices', 'Explored current approaches to cloud infrastructure and deployment.'],
    ],
    link: 'https://www.linkedin.com/feed/update/urn:li:activity:7395084992214753281/',
    linkLabel: 'View AWS event post',
  },
];

export function AchievementsSection({ isDark }: AchievementsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const revealTargets = section.querySelectorAll<HTMLElement>(
      '.achievements-heading, .achievement-story',
    );

    if (!('IntersectionObserver' in window)) {
      revealTargets.forEach((target) => target.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('is-revealed', entry.isIntersecting);
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });

    revealTargets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="achievements"
      className={`achievements-slide${isDark ? ' achievements-slide-dark' : ''}`}
      aria-labelledby="achievements-title"
    >
      <div className="achievement-wave"><WavyBarsBg isDark={isDark} /></div>
      <div className="achievements-content">
        <header className="achievements-heading" data-grid-avoid>
          <span>ACHIEVEMENTS</span>
          <h2 id="achievements-title"><span className="milestones-glaze-text">Milestones</span><span>.</span></h2>
          <p>Research, recognition, and ideas built to make a difference.</p>
        </header>

        {achievements.map((achievement) => (
          <article className={`achievement-feature${achievement.images ? ' achievement-feature--gallery' : achievement.image ? '' : ' achievement-feature--text-only'}`} key={achievement.number}>
            {achievement.stickers.map(({ label, Icon }, stickerIndex) => (
              <span className={`achievement-sticker achievement-sticker--${stickerIndex + 1}`} key={label} aria-hidden="true">
                <svg className="achievement-sticker-outline" aria-hidden="true">
                  <rect className="scroll-pill-dash" x="1" y="1" width="calc(100% - 2px)" height="calc(100% - 2px)" rx="12" ry="12" fill="none" stroke="rgba(255,255,255,.92)" strokeWidth="1.5" strokeDasharray="6 5" />
                </svg>
                <Icon />
                <span>{label}</span>
              </span>
            ))}
            {achievement.images ? (
              <div className="achievement-gallery">
                {achievement.images.map((image) => (
                  <figure className="achievement-photo" key={image.src}>
                    <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
                    <figcaption>{image.caption}</figcaption>
                  </figure>
                ))}
              </div>
            ) : achievement.image ? (
              <figure className="achievement-photo">
                <img src={achievement.image} alt={achievement.imageAlt} loading="lazy" decoding="async" />
                <figcaption>{achievement.caption}</figcaption>
              </figure>
            ) : null}
            <div className="achievement-story">
              <p className="achievement-kicker">{achievement.category}<span>{achievement.number}</span></p>
              <h3>{achievement.title}</h3>
              <p className="achievement-lead">{achievement.lead}</p>
              <dl className="achievement-facts">
                {achievement.facts.map(([label, description]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{description}</dd>
                  </div>
                ))}
              </dl>
              <a className="achievement-link" href={achievement.link} target="_blank" rel="noreferrer">
                {achievement.linkLabel} <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
