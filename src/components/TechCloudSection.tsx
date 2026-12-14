import { useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import {
  Cloud,
  Code2,
  Container,
  GitBranch,
  Layers,
  Server,
  Terminal,
  Workflow,
  X,
} from 'lucide-react';

export interface TechSkill {
  id: string;
  name: string;
  shortName: string;
  category: string;
  summary: string;
  tools: string[];
  highlight: string;
  icon: React.ReactNode;
}

const TECH_SKILLS: TechSkill[] = [
  {
    id: 'aws',
    name: 'Amazon Web Services (AWS)',
    shortName: 'AWS',
    category: 'Cloud Infrastructure',
    summary:
      'Architecting highly available, fault-tolerant multi-AZ cloud environments with automated scaling, VPC networking, and IAM least-privilege security.',
    tools: ['EC2', 'EKS', 'S3', 'VPC', 'IAM', 'Lambda', 'CloudWatch'],
    highlight: 'Multi-region production deployments with 99.99% uptime.',
    icon: <Cloud size={22} />,
  },
  {
    id: 'azure',
    name: 'Microsoft Azure',
    shortName: 'Microsoft Azure',
    category: 'Enterprise Cloud',
    summary:
      'Designing enterprise-grade cloud workloads on Azure with AKS, Virtual Networks, Azure AD / Entra ID, and automated resource provisioning.',
    tools: ['AKS', 'Azure VMs', 'VNet', 'Entra ID', 'Blob Storage', 'Monitor'],
    highlight: 'Hybrid cloud identity & containerized microservices.',
    icon: <Layers size={22} />,
  },
  {
    id: 'docker',
    name: 'Docker',
    shortName: 'Docker',
    category: 'Containerization',
    summary:
      'Building lightweight, multi-stage Docker images and reproducible local-to-production container workflows for microservices.',
    tools: ['Dockerfile', 'Docker Compose', 'Multi-Stage Builds', 'Registries'],
    highlight: '70% smaller container images with zero-drift environments.',
    icon: <Container size={22} />,
  },
  {
    id: 'gcp',
    name: 'Google Cloud Platform (GCP)',
    shortName: 'GCP',
    category: 'Cloud & Kubernetes',
    summary:
      'Deploying scalable workloads on GKE, Cloud Run, and Cloud Storage with global load balancing and IAM governance.',
    tools: ['GKE', 'Cloud Run', 'Compute Engine', 'Cloud IAM', 'Cloud SQL'],
    highlight: 'Serverless containers & global edge routing.',
    icon: <Cloud size={22} />,
  },
  {
    id: 'linux',
    name: 'Linux Admin',
    shortName: 'Linux Admin',
    category: 'Systems & OS',
    summary:
      'Managing production Linux servers, systemd services, kernel tuning, SSH hardening, firewalls, and shell automation.',
    tools: ['Ubuntu / RHEL', 'Bash', 'systemd', 'ufw / iptables', 'SSH', 'Nginx'],
    highlight: 'Hardened server fleets & automated health diagnostics.',
    icon: <Terminal size={22} />,
  },
  {
    id: 'github-actions',
    name: 'GitHub Actions',
    shortName: 'GitHub Actions',
    category: 'CI/CD Automation',
    summary:
      'Automating build, test, security scanning, and zero-downtime deployment pipelines triggered on every commit and pull request.',
    tools: ['Workflows', 'Matrix Builds', 'OIDC Auth', 'Self-Hosted Runners'],
    highlight: 'End-to-end automated releases from push to production.',
    icon: <GitBranch size={22} />,
  },
  {
    id: 'react',
    name: 'React',
    shortName: 'React',
    category: 'Frontend & Dashboards',
    summary:
      'Crafting fast, interactive cloud dashboards, portfolios, and real-time monitoring UIs with TypeScript and modern animations.',
    tools: ['React 18', 'TypeScript', 'Vite', 'Anime.js', 'Web Audio API'],
    highlight: 'Responsive, high-contrast interfaces with 60fps motion.',
    icon: <Code2 size={22} />,
  },
  {
    id: 'python',
    name: 'Python',
    shortName: 'Python',
    category: 'Automation & Scripting',
    summary:
      'Writing cloud automation scripts, infrastructure tooling, APIs, and serverless functions for operational efficiency.',
    tools: ['Boto3', 'FastAPI', 'CLI Tools', 'Asyncio', 'Pytest'],
    highlight: 'Automated cloud auditing, backups, and cost-saving scripts.',
    icon: <Server size={22} />,
  },
  {
    id: 'devops',
    name: 'DevOps CI/CD Pipelines & Architecture Tools',
    shortName: 'DevOps & Architecture',
    category: 'Infrastructure as Code',
    summary:
      'Designing end-to-end CI/CD architectures, Infrastructure as Code (IaC), and observability stacks for reliable delivery.',
    tools: ['Terraform', 'Kubernetes', 'Prometheus', 'Grafana', 'Helm', 'ArgoCD'],
    highlight: 'Repeatable, version-controlled cloud infrastructure.',
    icon: <Workflow size={22} />,
  },
];

interface TechCloudSectionProps {
  isDark: boolean;
}

export function TechCloudSection({ isDark }: TechCloudSectionProps) {
  const [activeSkill, setActiveSkill] = useState<TechSkill | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [cloudsVisible, setCloudsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => {
      setCloudsVisible(entry.isIntersecting && entry.intersectionRatio >= 0.2);
    }, { threshold: [0, 0.2, 0.45] });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!activeSkill || !modalRef.current) return;
    anime({
      targets: modalRef.current,
      scale: [0.84, 1],
      opacity: [0, 1],
      translateY: [18, 0],
      duration: 420,
      easing: 'easeOutElastic(1, .75)',
    });
  }, [activeSkill]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveSkill(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div
      ref={sectionRef}
      style={{
        position: 'relative',
        zIndex: 10,
        width: '100%',
        maxWidth: '1160px',
        margin: '0 auto',
        padding: '5rem 2rem',
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: '3.2rem' }}>
        <div
          data-grid-avoid
          style={{
            fontSize: '0.82rem',
            fontWeight: 700,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: isDark ? '#FC9E42' : 'rgba(255, 255, 255, 0.85)',
            marginBottom: '0.65rem',
          }}
        >
          Tech Stack &amp; Skills
        </div>
        <h2
          data-grid-avoid
          style={{
            fontFamily: 'Syne, sans-serif',
            fontSize: 'clamp(2.1rem, 4.2vw, 3.2rem)',
            fontWeight: 800,
            lineHeight: 1.08,
            color: '#FFFFFF',
          }}
        >
          Cloud &amp; DevOps Arsenal
        </h2>
        <p
          data-grid-avoid
          style={{
            marginTop: '0.75rem',
            fontSize: '1rem',
            color: isDark ? '#B8B0C2' : 'rgba(255, 255, 255, 0.86)',
          }}
        >
          Click any cloud to inspect tools, architecture &amp; highlights.
        </p>
      </div>

      {/* Hand-Drawn Faded Cloud Cards Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.8rem',
          alignItems: 'center',
        }}
      >
        {TECH_SKILLS.map((skill, idx) => (
          <button
            key={skill.id}
            type="button"
            onClick={() => setActiveSkill(skill)}
            className={`cloud-card${cloudsVisible ? ' cloud-card-visible' : ''}`}
            style={{
              position: 'relative',
              background: 'transparent',
              border: 'none',
              padding: '2.4rem 1.8rem 2rem',
              cursor: 'pointer',
              color: isDark ? '#1A1418' : '#FFFFFF',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              minHeight: '175px',
              ['--cloud-index' as string]: idx,
            }}
          >
            {/* Hand-Drawn Cloud SVG Silhouette + ClipPath */}
            <svg
              viewBox="0 0 320 190"
              preserveAspectRatio="none"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
                overflow: 'visible',
                zIndex: 1,
              }}
            >
              <defs>
                <clipPath id={`cloud-clip-${skill.id}`} clipPathUnits="objectBoundingBox">
                  <path
                    transform="scale(0.003125, 0.005263)"
                    d="M 62 158 C 28 158 14 134 22 108 C 27 90 44 80 62 82 C 66 48 96 24 134 26 C 160 27 182 40 194 60 C 210 46 238 48 254 64 C 266 76 268 92 264 102 C 292 104 306 126 298 148 C 292 162 274 166 254 164 Z"
                  />
                </clipPath>
              </defs>
              <path
                d="M 62 158 C 28 158 14 134 22 108 C 27 90 44 80 62 82 C 66 48 96 24 134 26 C 160 27 182 40 194 60 C 210 46 238 48 254 64 C 266 76 268 92 264 102 C 292 104 306 126 298 148 C 292 162 274 166 254 164 Z"
                fill={isDark ? '#FFE0D1' : '#101014'}
                stroke={
                  isDark
                    ? 'rgba(251, 123, 82, 0.42)'
                    : 'rgba(255, 255, 255, 0.55)'
                }
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Running light effect around cloud outline */}
              <path
                className="cloud-runner"
                d="M 62 158 C 28 158 14 134 22 108 C 27 90 44 80 62 82 C 66 48 96 24 134 26 C 160 27 182 40 194 60 C 210 46 238 48 254 64 C 266 76 268 92 264 102 C 292 104 306 126 298 148 C 292 162 274 166 254 164 Z"
                fill="none"
                stroke={isDark ? '#FC9E42' : '#FFFFFF'}
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="110 750"
                style={{
                  animationDelay: `${idx * 0.45}s`,
                  filter: isDark
                    ? 'drop-shadow(0 0 8px rgba(252,158,66,0.9))'
                    : 'drop-shadow(0 0 8px rgba(255,255,255,0.9))',
                }}
              />
            </svg>

            <div
              style={{
                position: 'relative',
                zIndex: 2,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.55rem',
                marginTop: '0.6rem',
              }}
            >
              <div
                style={{
                  color: isDark ? '#1A1418' : '#FFFFFF',
                  opacity: 0.95,
                }}
              >
                {skill.icon}
              </div>
              <div
                style={{
                  fontFamily: 'Syne, sans-serif',
                  fontSize: '1.12rem',
                  fontWeight: 700,
                  lineHeight: 1.2,
                  maxWidth: '210px',
                }}
              >
                {skill.shortName}
              </div>
              <div
                style={{
                  fontSize: '0.75rem',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  color: isDark ? 'rgba(26, 20, 24, 0.72)' : 'rgba(255, 255, 255, 0.8)',
                }}
              >
                {skill.category}
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Unique Animated Skill Popup Modal */}
      {activeSkill && (
        <div
          onClick={() => setActiveSkill(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            background: 'rgba(9, 8, 12, 0.62)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem',
          }}
        >
          <div
            ref={modalRef}
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '520px',
              borderRadius: '24px',
              padding: '2.2rem',
              background: isDark
                ? 'linear-gradient(155deg, #16121C 0%, #231618 100%)'
                : 'linear-gradient(155deg, #E35252 0%, #EC5F4A 45%, #FB7B52 100%)',
              border: `2px solid ${isDark ? 'rgba(251, 123, 82, 0.5)' : 'rgba(255, 255, 255, 0.65)'}`,
              boxShadow: '0 28px 70px rgba(0, 0, 0, 0.4)',
              color: '#FFFFFF',
            }}
          >
            <button
              type="button"
              onClick={() => setActiveSkill(null)}
              aria-label="Close"
              style={{
                position: 'absolute',
                top: '1.25rem',
                right: '1.25rem',
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                border: '1px solid rgba(255, 255, 255, 0.35)',
                background: 'rgba(255, 255, 255, 0.12)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={16} />
            </button>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.78rem',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: isDark ? '#FC9E42' : 'rgba(255, 255, 255, 0.88)',
                marginBottom: '0.6rem',
              }}
            >
              {activeSkill.icon}
              {activeSkill.category}
            </div>

            <h3
              style={{
                fontFamily: 'Syne, sans-serif',
                fontSize: '1.75rem',
                fontWeight: 800,
                lineHeight: 1.15,
                marginBottom: '0.9rem',
              }}
            >
              {activeSkill.name}
            </h3>

            <p
              style={{
                fontSize: '1rem',
                lineHeight: 1.65,
                color: 'rgba(255, 255, 255, 0.92)',
                marginBottom: '1.3rem',
              }}
            >
              {activeSkill.summary}
            </p>

            <div
              style={{
                padding: '0.85rem 1rem',
                borderRadius: '14px',
                background: 'rgba(255, 255, 255, 0.12)',
                border: '1px solid rgba(255, 255, 255, 0.22)',
                fontSize: '0.9rem',
                fontWeight: 500,
                marginBottom: '1.4rem',
              }}
            >
              ⚡ {activeSkill.highlight}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {activeSkill.tools.map((tool) => (
                <span
                  key={tool}
                  style={{
                    padding: '0.35rem 0.85rem',
                    borderRadius: '999px',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    background: 'rgba(255, 255, 255, 0.18)',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                  }}
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
