import { useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import { ArrowDown, ArrowUpRight, Cloud, Mail } from 'lucide-react';
import { AnimatedLogo } from './components/AnimatedLogo';
import { HandDrawnBox } from './components/HandDrawnBox';
import { GridPulse } from './components/ui/grid-pulse';
import { StickerBomb } from './components/ui/sticker-bomb';
import { WavyBarsBg } from './components/WavyBarsBg';
import { TechCloudSection } from './components/TechCloudSection';
import { CertificateCarousel } from './components/CertificateCarousel';
import { FaqDrawer } from './components/ui/faq-drawer';
import { AchievementsSection } from './components/AchievementsSection';
import { EducationFeatureSteps } from './components/EducationFeatureSteps';
import { ContactSection } from './components/ContactSection';

export default function App() {
  const aboutRef = useRef<HTMLElement | null>(null);
  const pageScrollRef = useRef<HTMLDivElement | null>(null);
  const headerRunnerRef = useRef<SVGPathElement | null>(null);
  const [aboutProgress, setAboutProgress] = useState(0);
  const [aboutVisible, setAboutVisible] = useState(false);
  const [isDark, setIsDark] = useState(() => localStorage.getItem('hm-theme') === 'dark');
  const [activeSection, setActiveSection] = useState('home');
  const [headerScrolled, setHeaderScrolled] = useState(false);

  const playDrawerSound = () => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(110, now + 0.18);

      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.21);
    } catch {
      // Ignore if audio is blocked
    }
  };

  useEffect(() => {
    document.body.classList.toggle('dark-mode', isDark);
    localStorage.setItem('hm-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  useEffect(() => {
    const sectionIds = ['home', 'about', 'skills', 'certifications', 'projects', 'achievements', 'education', 'contact'];
    const scroller = pageScrollRef.current;
    if (!scroller) return;
    const sections = sectionIds.map((id) => document.getElementById(id)).filter((section): section is HTMLElement => Boolean(section));
    const observer = new IntersectionObserver((entries) => {
      const current = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      const id = current?.target.id;
      if (id) setActiveSection(id);
    }, { root: scroller, rootMargin: '-18% 0px -55% 0px', threshold: [0, 0.1, 0.25, 0.5] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const scroller = pageScrollRef.current;
    if (!scroller) return;
    const updateHeader = () => setHeaderScrolled(scroller.scrollTop > 24);
    updateHeader();
    scroller.addEventListener('scroll', updateHeader, { passive: true });
    return () => scroller.removeEventListener('scroll', updateHeader);
  }, []);

  useEffect(() => {
    anime
      .timeline({ easing: 'easeOutExpo' })
      .add({
        targets: '.fade-in',
        opacity: [0, 1],
        translateY: [22, 0],
        delay: anime.stagger(90),
        duration: 800,
      });

    if (headerRunnerRef.current) {
      anime({
        targets: headerRunnerRef.current,
        strokeDashoffset: [0, -2400],
        duration: 5000,
        loop: true,
        easing: 'linear',
      });
    }
  }, []);

  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      const el = aboutRef.current;
      const scroller = pageScrollRef.current;
      if (!el || !scroller) return;
      const rect = el.getBoundingClientRect();
      const vh = scroller.clientHeight;
      // 0 when #about is below viewport, 0.5 when #about is centered (rect.top === 0), 1 when scrolled past
      const normalized = 0.5 - rect.top / (vh * 1.7);
      setAboutProgress(Math.min(Math.max(normalized, 0), 1));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    const scroller = pageScrollRef.current;
    scroller?.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      cancelAnimationFrame(rafId);
      scroller?.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const section = aboutRef.current;
    const scroller = pageScrollRef.current;
    if (!section || !scroller) return;
    const observer = new IntersectionObserver(([entry]) => {
      setAboutVisible(entry.isIntersecting && entry.intersectionRatio >= 0.2);
    }, { root: scroller, threshold: [0, 0.2, 0.45] });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Bell-curve scroll zoom: hidden (0) -> FULL reveal at center (1) -> hidden as you scroll past (0)
  const bell = Math.sin(aboutProgress * Math.PI);
  const photoScale = 0.65 + bell * 0.39; // 0.65 -> 1.04 -> 0.65
  const innerZoom = 1 + bell * 0.08; // 1.00 -> 1.08 -> 1.00
  const photoOpacity = bell; // 0 -> 1 -> 0
  const photoY = (1 - bell) * 28; // 28px -> 0px -> 28px

  return (
    <div className="portfolio-shell">
        <div className={`site-header-shell${headerScrolled ? ' is-scrolled' : ''}`}>
          <header
            className="site-nav-header"
            style={{
              position: 'relative',
              width: '100%',
              padding: '1.4rem 1.8rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.5rem',
              borderRadius: '16px',
            }}
          >
            {/* Hand-Drawn Ruffled SVG Border + Looping Runner */}
            <svg
              viewBox="0 0 1200 84"
              preserveAspectRatio="none"
              style={{
                position: 'absolute',
                inset: '-5px',
                width: 'calc(100% + 10px)',
                height: 'calc(100% + 10px)',
                pointerEvents: 'none',
                overflow: 'visible',
              }}
            >
              <path
                d="M 14 10 Q 300 3 600 9 T 1186 8 Q 1195 42 1188 74 Q 900 80 600 74 T 12 76 Q 5 42 14 10 Z"
                fill="none"
                stroke="rgba(255, 255, 255, 0.42)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 18 6 Q 320 12 620 5 T 1182 12 Q 1190 45 1184 78 Q 880 72 580 79 T 16 72 Q 10 38 18 6 Z"
                fill="none"
                stroke="rgba(255, 255, 255, 0.28)"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                ref={headerRunnerRef}
                d="M 14 10 Q 300 3 600 9 T 1186 8 Q 1195 42 1188 74 Q 900 80 600 74 T 12 76 Q 5 42 14 10 Z"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeDasharray="180 2220"
                style={{ filter: 'drop-shadow(0 0 8px rgba(255,255,255,0.85))' }}
              />
            </svg>

            <div
              className="fade-in"
              style={{
                position: 'relative',
                zIndex: 2,
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                fontFamily: 'Syne, sans-serif',
                fontSize: '1.45rem',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                color: '#FFFFFF',
                opacity: 0,
                flexShrink: 0,
              }}
            >
              <AnimatedLogo isDark={isDark} onToggle={() => setIsDark((d) => !d)} />
              <span>
                HM<span className="hm-dot">.</span>
              </span>
            </div>

            <nav
              className="fade-in"
              style={{
                position: 'relative',
                zIndex: 2,
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'flex-end',
                gap: '1.25rem',
                opacity: 0,
              }}
            >
              {[
                { label: 'Home', href: '#home' },
                { label: 'About', href: '#about' },
                { label: 'Tech Stack / Skills', href: '#skills' },
                { label: 'Certifications', href: '#certifications' },
                { label: 'Projects', href: '#projects' },
                { label: 'Achievements', href: '#achievements' },
                { label: 'Education', href: '#education' },
                { label: 'Contact', href: '#contact' },
              ].map((item) => (
                <a
                  key={item.label}
                  className={`section-nav-link${activeSection === item.href.slice(1) ? ' is-active' : ''}`}
                  href={item.href}
                  onClick={() => setActiveSection(item.href.slice(1))}
                  style={{
                    color: 'rgba(255, 255, 255, 0.9)',
                    textDecoration: 'none',
                    fontSize: '0.88rem',
                    fontWeight: 500,
                    whiteSpace: 'nowrap',
                  }}
                >
                  <svg className="section-nav-outline" aria-hidden="true">
                    <rect className="scroll-pill-dash" x="1" y="1" width="calc(100% - 2px)" height="calc(100% - 2px)" rx="18" ry="18" fill="none" stroke="rgba(255,255,255,.78)" strokeWidth="1.4" strokeDasharray="6 5" />
                  </svg>
                  {item.label}
                </a>
              ))}
            </nav>
          </header>
        </div>
      <main className="page-scroll" ref={pageScrollRef}>
      {/* SLIDE 1: Clean Landing Hero with Tech StickerBomb */}
      <StickerBomb id="home" initial={10} limit={22} size={0.82}>

        {/* Hero Content */}
        <div
          style={{
            width: '100%',
            maxWidth: '1160px',
            margin: '0 auto',
            padding: '2rem 2rem 4rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            justifyContent: 'center',
            flex: 1,
          }}
        >
          <div
            className="fade-in"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.45rem 1rem',
              borderRadius: '999px',
              background: 'rgba(255, 255, 255, 0.16)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              fontSize: '0.85rem',
              fontWeight: 600,
              letterSpacing: '0.04em',
              marginBottom: '1.5rem',
              opacity: 0,
            }}
          >
            <Cloud size={15} />
            CLOUD COMPUTING SPECIALIST
          </div>

          <h1
            className="fade-in"
            style={{
              fontFamily: 'Syne, sans-serif',
              fontSize: 'clamp(3.2rem, 7.5vw, 6rem)',
              fontWeight: 800,
              lineHeight: 0.98,
              letterSpacing: '-0.03em',
              marginBottom: '1.4rem',
              opacity: 0,
            }}
          >
            Harshit Mehta
          </h1>

          <p
            className="fade-in"
            style={{
              fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
              lineHeight: 1.6,
              color: 'rgba(255, 255, 255, 0.9)',
              maxWidth: '600px',
              marginBottom: '2.4rem',
              opacity: 0,
            }}
          >
            Designing scalable cloud architectures, automated infrastructure, and
            reliable distributed systems.
          </p>

          <div
            className="fade-in"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1rem',
              opacity: 0,
            }}
          >
            <a
              className="btn-primary"
              href="https://harshitmehta1012.wixsite.com/webportfolio"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'none' }}
            >
              See My Builds <ArrowUpRight size={18} />
            </a>
            <a className="btn-secondary" href="mailto:harshitmehta1012@gmail.com">
              <Mail size={17} />
              Contact Me
            </a>
          </div>
        </div>

        {/* Scroll Hint */}
        <div
          className="fade-in"
          style={{
            width: '100%',
            maxWidth: '1160px',
            margin: '0 auto',
            padding: '1.5rem 2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '0.85rem',
            color: 'rgba(255, 255, 255, 0.8)',
            opacity: 0,
          }}
        >
          <span>© {new Date().getFullYear()} Harshit Mehta · Cloud Computing</span>
          <a
            className="hero-scroll-link"
            href="#about"
            onClick={playDrawerSound}
            style={{
              position: 'relative',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.5rem 1.15rem',
              borderRadius: '999px',
              color: '#FFFFFF',
              textDecoration: 'none',
              fontWeight: 500,
            }}
          >
            <svg
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
                overflow: 'visible',
              }}
            >
              <rect
                className="scroll-pill-dash"
                x="1"
                y="1"
                width="calc(100% - 2px)"
                height="calc(100% - 2px)"
                rx="20"
                ry="20"
                fill="none"
                stroke="rgba(255, 255, 255, 0.78)"
                strokeWidth="1.6"
                strokeDasharray="6 5"
              />
            </svg>
            Scroll down <ArrowDown size={14} />
          </a>
        </div>
      </StickerBomb>

      {/* SLIDE 2: About Me (Left Hand-Drawn Box) + Scroll-Zoom Photo (Right Side) */}
      <section
        id="about"
        ref={aboutRef}
        className={aboutVisible ? 'about-section about-section-visible' : 'about-section'}
        style={{
          position: 'relative',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
        }}
      >
        <WavyBarsBg isDark={isDark} />
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            width: '100%',
            maxWidth: '1160px',
            margin: '0 auto',
            padding: '4rem 2rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            alignItems: 'center',
            gap: '4rem',
          }}
        >
        {/* Left: Crazy Hand-Drawn Sketchy Box with About Me */}
        <HandDrawnBox>
          <div className="about-reveal"
            style={{
              ['--about-index' as string]: 0,
              fontSize: '0.82rem',
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'rgba(255, 255, 255, 0.82)',
              marginBottom: '0.75rem',
            }}
          >
            About Me
          </div>

          <h2 className="about-reveal"
            style={{
              ['--about-index' as string]: 1,
              fontFamily: 'Syne, sans-serif',
              fontSize: 'clamp(2rem, 3.6vw, 2.8rem)',
              fontWeight: 800,
              lineHeight: 1.08,
              marginBottom: '1.2rem',
            }}
          >
            Building the backbone of modern cloud.
          </h2>

          <p className="about-reveal"
            style={{
              ['--about-index' as string]: 2,
              fontSize: '1.05rem',
              lineHeight: 1.7,
              color: 'rgba(255, 255, 255, 0.92)',
              marginBottom: '1.1rem',
            }}
          >
            I&apos;m <strong>Harshit Mehta</strong>, a Cloud Computing specialist
            focused on architecting fault-tolerant, high-availability systems
            across AWS, Kubernetes, and Terraform.
          </p>

          <p className="about-reveal"
            style={{
              ['--about-index' as string]: 3,
              fontSize: '1rem',
              lineHeight: 1.7,
              color: 'rgba(255, 255, 255, 0.86)',
            }}
          >
            From zero-downtime CI/CD pipelines to multi-region container
            orchestration, I turn complex infrastructure into clean, automated,
            and cost-efficient cloud platforms.
          </p>
        </HandDrawnBox>

        {/* Right: Scroll-Zoom Photo */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '390px',
              aspectRatio: '3 / 4',
              borderRadius: '28px',
              overflow: 'hidden',
              border: '2.5px solid rgba(255, 255, 255, 0.5)',
              boxShadow: `0 ${20 + bell * 24}px ${45 + bell * 35}px rgba(0, 0, 0, ${0.18 + bell * 0.16})`,
              transform: `translate3d(0, ${photoY}px, 0) scale(${photoScale})`,
              opacity: photoOpacity,
              willChange: 'transform, opacity',
              background: 'rgba(255, 255, 255, 0.12)',
            }}
          >
            <img
              src="/harshit-photo.jpg"
              alt="Harshit Mehta"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center top',
                transform: `scale(${innerZoom})`,
                willChange: 'transform',
                display: 'block',
              }}
            />
          </div>
        </div>
        </div>
      </section>

      {/* SLIDE 3: Tech Stack / Skills with GridPulse Background + Cloud Cards */}
      <section
        id="skills"
        style={{
          position: 'relative',
          minHeight: '100vh',
          width: '100%',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <GridPulse />
        <TechCloudSection isDark={isDark} />
      </section>

      {/* SLIDE 4: Certifications */}
      <section
        id="certifications"
        style={{
          position: 'relative',
          minHeight: '100vh',
          width: '100%',
          padding: '2rem 0 0',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        <div className="certificate-heading">
          <h2>Certifications<span>.</span></h2>
          <p>Learning, building, and validating skills along the way.</p>
        </div>
        <CertificateCarousel />
      </section>

      {/* SLIDE 5: Projects */}
      <section
        id="projects"
        style={{
          position: 'relative',
          minHeight: '100vh',
          width: '100%',
        }}
      >
        <FaqDrawer
          label="PROJECT INDEX"
          className="projects-faq-host"
          title="Selected projects."
          lead="Open a project file for its overview, skills, architecture, and technical focus."
          drawer="Projects 01-06"
          count={6}
          open="none"
          askNote=""
          askLabel=""
          finish="graphite"
        />
      </section>

      {/* SLIDE 6: Achievements */}
      <AchievementsSection isDark={isDark} />

      {/* SLIDE 7: Education — content will be added next */}
      <EducationFeatureSteps />
      <ContactSection />
      </main>
    </div>
  );
}
