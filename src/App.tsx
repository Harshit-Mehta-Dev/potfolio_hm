import { useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import { ArrowDown, ArrowUpRight, Cloud, Mail } from 'lucide-react';
import { AnimatedLogo } from './components/AnimatedLogo';
import { HandDrawnBox } from './components/HandDrawnBox';

export default function App() {
  const aboutRef = useRef<HTMLElement | null>(null);
  const [aboutProgress, setAboutProgress] = useState(0);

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
  }, []);

  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      const el = aboutRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when #about is below viewport, 0.5 when #about is centered (rect.top === 0), 1 when scrolled past
      const normalized = 0.5 - rect.top / (vh * 1.7);
      setAboutProgress(Math.min(Math.max(normalized, 0), 1));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Bell-curve scroll zoom: hidden (0) -> FULL reveal at center (1) -> hidden as you scroll past (0)
  const bell = Math.sin(aboutProgress * Math.PI);
  const photoScale = 0.65 + bell * 0.39; // 0.65 -> 1.04 -> 0.65
  const innerZoom = 1 + bell * 0.08; // 1.00 -> 1.08 -> 1.00
  const photoOpacity = bell; // 0 -> 1 -> 0
  const photoY = (1 - bell) * 28; // 28px -> 0px -> 28px

  return (
    <div>
      {/* SLIDE 1: Clean Landing Hero (No Photo Here) */}
      <section
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {/* Top Navigation */}
        <header
          style={{
            width: '100%',
            maxWidth: '1160px',
            margin: '0 auto',
            padding: '1.75rem 2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div
            className="fade-in"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              fontFamily: 'Syne, sans-serif',
              fontSize: '1.5rem',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              color: '#FFFFFF',
              opacity: 0,
            }}
          >
            <AnimatedLogo />
            <span>HM.</span>
          </div>

          <nav
            className="fade-in"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '2rem',
              opacity: 0,
            }}
          >
            {['About', 'Projects', 'Skills', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                style={{
                  color: 'rgba(255, 255, 255, 0.88)',
                  textDecoration: 'none',
                  fontSize: '0.95rem',
                  fontWeight: 500,
                }}
              >
                {item}
              </a>
            ))}
          </nav>
        </header>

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
            <button className="btn-primary">
              View Projects <ArrowUpRight size={18} />
            </button>
            <button className="btn-secondary">
              <Mail size={17} />
              Contact Me
            </button>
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
            href="#about"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: '#FFFFFF',
              textDecoration: 'none',
              fontWeight: 500,
            }}
          >
            Scroll down <ArrowDown size={14} />
          </a>
        </div>
      </section>

      {/* SLIDE 2: About Me (Left Hand-Drawn Box) + Scroll-Zoom Photo (Right Side) */}
      <section
        id="about"
        ref={aboutRef}
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <div
          style={{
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
          <div
            style={{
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

          <h2
            style={{
              fontFamily: 'Syne, sans-serif',
              fontSize: 'clamp(2rem, 3.6vw, 2.8rem)',
              fontWeight: 800,
              lineHeight: 1.08,
              marginBottom: '1.2rem',
            }}
          >
            Building the backbone of modern cloud.
          </h2>

          <p
            style={{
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

          <p
            style={{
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
    </div>
  );
}
