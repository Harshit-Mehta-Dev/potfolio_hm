import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, X } from 'lucide-react';
import { SmearCarousel, type SmearItem } from './ui/smear-carousel';
import { playCertificateSlideSound } from '../uiSounds';

type Certificate = SmearItem & {
  issuer: string;
  issuerUrl: string;
  issued?: string;
  credentialId: string;
  description: string;
  credentialUrl: string;
  pdfUrl?: string;
  program?: string;
  validUntil?: string;
  details?: { label: string; value: string }[];
};

const oracleUniversity = 'https://www.linkedin.com/showcase/oracle-university/';

const certificates: Certificate[] = [
  {
    src: '/certificates/oracle-devops-professional.png',
    alt: 'Oracle Cloud Infrastructure 2025 Certified DevOps Professional certificate awarded to Harshit Mehta',
    title: 'OCI 2025 DevOps Professional',
    caption: 'Oracle Cloud Infrastructure · Professional',
    issuer: 'Oracle University',
    issuerUrl: oracleUniversity,
    issued: 'October 22, 2025',
    validUntil: 'October 18, 2028',
    credentialId: '3232214030CI25DOPCP',
    description: 'Oracle Cloud Infrastructure 2025 DevOps Professional certification.',
    credentialUrl: '',
  },
  {
    src: '/certificates/oracle-foundations-associate.png',
    alt: 'Oracle Cloud Infrastructure 2025 Certified Foundations Associate certificate awarded to Harshit Mehta',
    title: 'OCI 2025 Foundations Associate',
    caption: 'Oracle Cloud Infrastructure · Foundations',
    issuer: 'Oracle University',
    issuerUrl: oracleUniversity,
    issued: 'October 19, 2025',
    validUntil: 'October 18, 2028',
    program: "Oracle’s Race to Certification 2025",
    credentialId: '1029353550CI25FNDCFA',
    description: "Oracle Cloud Infrastructure 2025 Foundations Associate certification, earned under Oracle’s Race to Certification 2025 program.",
    credentialUrl: '',
  },
  {
    src: '/certificates/nptel-cloud-computing.png',
    alt: 'NPTEL Elite online certificate for Cloud Computing awarded to Harshit Mehta by IIT Kharagpur',
    title: 'NPTEL Cloud Computing',
    caption: 'IIT Kharagpur · 12-week course',
    issuer: 'NPTEL · IIT Kharagpur',
    issuerUrl: '',
    issued: 'Jul–Oct 2025',
    credentialId: 'NPTEL25CS107S1458701081',
    description: 'Elite certificate for successfully completing the 12-week Cloud Computing course.',
    credentialUrl: '',
    details: [
      { label: 'Final score', value: '66%' },
      { label: 'Online assignments', value: '23.22 / 25' },
      { label: 'Proctored exam', value: '42.75 / 75' },
    ],
  },
  {
    src: '/certificates/aws-academy-cloud-architecting.png',
    alt: 'AWS Academy Graduate Cloud Architecting training badge awarded to Harshit Mehta',
    title: 'AWS Academy Cloud Architecting',
    caption: 'AWS Academy · 60 hours',
    issuer: 'AWS Academy',
    issuerUrl: '',
    issued: '01/07/2026',
    credentialId: 'Credly digital badge',
    description: 'Certificate of Completion for the AWS Academy Graduate – Cloud Architecting training badge.',
    credentialUrl: 'https://www.credly.com/go/rZxqWfHI',
    details: [{ label: 'Course hours', value: '60 hours' }],
  },
  {
    src: '/certificates/red-hat-system-administration-i-preview.svg',
    pdfUrl: '/certificates/red-hat-system-administration-i.pdf',
    alt: 'Red Hat System Administration I certificate of attendance for Harshit Mehta',
    title: 'Red Hat System Administration I',
    caption: 'Red Hat · RH124 - RHA',
    issuer: 'Red Hat',
    issuerUrl: 'https://www.redhat.com/',
    issued: 'September 20, 2026',
    credentialId: 'RH124 - RHA · Version 10',
    description: 'Certificate of attendance for Red Hat System Administration I (RH124 - RHA), version 10.',
    credentialUrl: 'https://www.credly.com/badges/cb87c263-ce93-47f1-be88-50ee6d08eb44',
    details: [{ label: 'Credit hours', value: '40' }],
  },
  {
    src: '/certificates/red-hat-system-administration-ii-preview.svg',
    pdfUrl: '/certificates/red-hat-system-administration-ii.pdf',
    alt: 'Red Hat System Administration II certificate of attendance for Harshit Mehta',
    title: 'Red Hat System Administration II',
    caption: 'Red Hat · RH134 - RHA',
    issuer: 'Red Hat',
    issuerUrl: 'https://www.redhat.com/',
    issued: 'November 06, 2026',
    credentialId: 'RH134 - RHA · Version 10',
    description: 'Certificate of attendance for Red Hat System Administration II (RH134 - RHA), version 10.',
    credentialUrl: 'https://www.credly.com/badges/729e8e09-b08a-40de-8fe4-0dc6818f0cad',
    details: [{ label: 'Credit hours', value: '40' }],
  },
  {
    src: '/certificates/mongodb-ai-agents.png',
    alt: 'MongoDB Skill proof of completion for Building AI Agents with MongoDB awarded to Harshit Mehta',
    title: 'AI Agents with MongoDB',
    caption: 'MongoDB Skill · AI Agents',
    issuer: 'MongoDB',
    issuerUrl: 'https://www.mongodb.com/',
    issued: 'August 06, 2026',
    credentialId: 'Credly badge',
    description: 'Proof of completion for Building AI Agents with MongoDB.',
    credentialUrl: 'https://www.credly.com/badges/241b218f-4898-4289-a15f-aa5d67b951c7',
  },
  {
    src: '/certificates/mongodb-rag-apps.png',
    alt: 'MongoDB Skill proof of completion for Building RAG Apps Using MongoDB awarded to Harshit Mehta',
    title: 'RAG Apps with MongoDB',
    caption: 'MongoDB Skill · Retrieval-augmented generation',
    issuer: 'MongoDB',
    issuerUrl: 'https://www.mongodb.com/',
    issued: 'August 06, 2026',
    credentialId: 'Credly badge',
    description: 'Proof of completion for Building RAG Apps Using MongoDB.',
    credentialUrl: 'https://www.credly.com/badges/88e95e02-5d9b-4daa-8f34-8b34e5d8b70f',
  },
  {
    src: '/certificates/mongodb-vector-search.png',
    alt: 'MongoDB Skill proof of completion for Building AI-Powered Search with MongoDB Vector Search awarded to Harshit Mehta',
    title: 'MongoDB Vector Search',
    caption: 'MongoDB Skill · Vector Search Fundamentals',
    issuer: 'MongoDB',
    issuerUrl: 'https://www.mongodb.com/',
    issued: 'August 06, 2026',
    credentialId: 'Credly badge',
    description: 'Proof of completion for Building AI-Powered Search with MongoDB Vector Search.',
    credentialUrl: 'https://www.credly.com/badges/8f1dd32d-49e9-454d-b0ca-0ddfe306abba',
  },
  {
    src: '/certificates/raspberry-pi-physical-computing.png',
    alt: 'Raspberry Pi Foundation certificate for Introduction to physical computing and electronic circuits awarded to Harshit Mehta22',
    title: 'Physical Computing & Circuits',
    caption: 'Raspberry Pi Foundation',
    issuer: 'Raspberry Pi Foundation',
    issuerUrl: 'https://www.raspberrypi.org/',
    issued: 'September 03, 2026',
    credentialId: 'Certificate of completion',
    description: 'Certificate for Introduction to physical computing and electronic circuits.',
    credentialUrl: '',
  },
  {
    src: '/certificates/i2or-young-innovator.png',
    alt: 'I2OR Young Innovator Mindset certificate of achievement awarded to Harshit Mehta by Lovely Professional University',
    title: 'I2OR Young Innovator Mindset',
    caption: 'I2OR · Innovation Mindset',
    issuer: 'I2OR · Lovely Professional University',
    issuerUrl: 'https://www.lpu.in/',
    credentialId: 'I2OR/2025/IM/16',
    description: 'Young Innovator Mindset certification by the International Institute of Organized Research, organized with Lovely Professional University.',
    credentialUrl: '',
  },
  {
    src: '/certificates/google-networking-coursera.png',
    alt: 'Google and Coursera course certificate for The Bits and Bytes of Computer Networking awarded to Harshit Mehta',
    title: 'The Bits and Bytes of Computer Networking',
    caption: 'Google · Coursera',
    issuer: 'Google · Coursera',
    issuerUrl: 'https://www.coursera.org/',
    credentialId: 'See original certificate',
    description: 'Completed The Bits and Bytes of Computer Networking, an online course authorized by Google and offered through Coursera.',
    credentialUrl: '',
  },
  {
    src: '/certificates/ibm-hardware-operating-systems.png',
    alt: 'IBM and Coursera certificate for Introduction to Hardware and Operating Systems awarded to Harshit Mehta',
    title: 'Introduction to Hardware and Operating Systems',
    caption: 'IBM · Coursera',
    issuer: 'IBM · Coursera',
    issuerUrl: 'https://www.coursera.org/',
    issued: 'September 10, 2024',
    credentialId: 'GVYW2816A2ZB',
    description: 'Completed the online course Introduction to Hardware and Operating Systems, authorized by IBM and offered through Coursera.',
    credentialUrl: 'https://www.coursera.org/verify/GVYW2816A2ZB',
  },
  {
    src: '/certificates/hackerrank-problem-solving-basic.png',
    pdfUrl: '/certificates/hackerrank-problem-solving-basic.pdf',
    alt: 'HackerRank Problem Solving Basic certificate of accomplishment awarded to Harshit Mehta',
    title: 'Problem Solving (Basic)',
    caption: 'HackerRank · Skills certification',
    issuer: 'HackerRank',
    issuerUrl: 'https://www.hackerrank.com/',
    issued: 'October 15, 2025',
    credentialId: 'C4BFB6A6C134',
    description: 'Passed the HackerRank Problem Solving (Basic) skill certification test.',
    credentialUrl: 'https://www.hackerrank.com/certificates/C4BFB6A6C134',
  },
  {
    src: '/certificates/infosys-master-generative-ai.png',
    alt: 'Infosys Springboard certificate for Master Generative AI and Generative AI tools awarded to Harshit Mehta',
    title: 'Master Generative AI & Generative AI Tools',
    caption: 'Infosys Springboard · Generative AI',
    issuer: 'Infosys Springboard',
    issuerUrl: 'https://verify.onwingspan.com/',
    issued: 'August 13, 2025',
    credentialId: 'Certificate QR code',
    description: 'Completed Master Generative AI & Generative AI tools (ChatGPT & more).',
    credentialUrl: 'https://verify.onwingspan.com/',
  },
  {
    src: '/certificates/infosys-chatgpt-prompt-engineering.png',
    alt: 'Infosys Springboard certificate for ChatGPT-4 Prompt Engineering awarded to Harshit Mehta',
    title: 'ChatGPT-4 Prompt Engineering',
    caption: 'Infosys Springboard · Generative AI & LLMs',
    issuer: 'Infosys Springboard',
    issuerUrl: 'https://verify.onwingspan.com/',
    issued: 'August 11, 2025',
    credentialId: 'Certificate QR code',
    description: 'Completed ChatGPT-4 Prompt Engineering: ChatGPT, Generative AI & LLM.',
    credentialUrl: 'https://verify.onwingspan.com/',
  },
  {
    src: '/certificates/infosys-no-code-generative-ai.png',
    alt: 'Infosys Springboard certificate for Build Generative AI Apps and Solutions with No-Code Tools awarded to Harshit Mehta',
    title: 'Build Generative AI Apps with No-Code Tools',
    caption: 'Infosys Springboard · No-code AI',
    issuer: 'Infosys Springboard',
    issuerUrl: 'https://verify.onwingspan.com/',
    issued: 'August 11, 2025',
    credentialId: 'Certificate QR code',
    description: 'Completed Build Generative AI Apps and Solutions with No-Code Tools.',
    credentialUrl: 'https://verify.onwingspan.com/',
  },
  {
    src: '/certificates/infosys-computational-theory.png',
    alt: 'Infosys Springboard certificate for Computational Theory: Language Principle and Finite Automata Theory awarded to Harshit Mehta',
    title: 'Computational Theory',
    caption: 'Infosys Springboard · Automata theory',
    issuer: 'Infosys Springboard',
    issuerUrl: 'https://verify.onwingspan.com/',
    issued: 'August 19, 2025',
    credentialId: 'Certificate QR code',
    description: 'Completed Computational Theory: Language Principle & Finite Automata Theory.',
    credentialUrl: 'https://verify.onwingspan.com/',
  },
  {
    src: '/certificates/leetcode-50-days-2026.svg',
    alt: 'LeetCode 50 Days Badge 2026 for solving problems 50 or more days in 2026',
    title: '50 Days Badge 2026',
    caption: 'LeetCode · 50+ days of problem solving',
    issuer: 'LeetCode',
    issuerUrl: 'https://leetcode.com/',
    credentialId: '50 Days Badge 2026',
    description: 'Recognition for solving problems 50 or more days during 2026.',
    credentialUrl: '',
    details: [{ label: 'Achievement', value: 'Solved problems 50+ days in 2026' }],
  },
  {
    src: '/certificates/infosys-ai-for-everyone.png',
    pdfUrl: '/certificates/infosys-ai-for-everyone.pdf',
    alt: 'Infosys Springboard certificate for AI for Everyone: Understanding and Applying the Basics awarded to Harshit Mehta',
    title: 'AI for Everyone',
    caption: 'Infosys Springboard · AI fundamentals',
    issuer: 'Infosys Springboard',
    issuerUrl: 'https://verify.onwingspan.com/',
    issued: 'August 08, 2026',
    credentialId: 'Certificate QR code',
    description: 'Completed AI for Everyone: Understanding and Applying the Basics.',
    credentialUrl: 'https://verify.onwingspan.com/',
  },
  {
    src: '/certificates/ibm-journey-cloud-preview.svg',
    pdfUrl: '/certificates/ibm-journey-cloud.pdf',
    alt: 'IBM SkillsBuild certificate for Journey to Cloud: Orchestrating your Solution awarded to Harshit Mehta',
    title: 'Journey to Cloud: Orchestrating your Solution',
    caption: 'IBM SkillsBuild · Cloud',
    issuer: 'IBM SkillsBuild',
    issuerUrl: 'https://skillsbuild.org/',
    issued: 'August 08, 2026',
    credentialId: 'cca34c4f-b296-472b-b3d1-4c5ead5f698f',
    description: 'Completed the IBM SkillsBuild Journey to Cloud: Orchestrating your Solution learning path.',
    credentialUrl: 'https://www.credly.com/badges/cca34c4f-b296-472b-b3d1-4c5ead5f698f',
  },
  {
    src: '/certificates/infosys-core-devops-skills.png',
    pdfUrl: '/certificates/infosys-core-devops-skills.pdf',
    alt: 'Infosys Springboard certificate for Core DevOps Skills: Agile and DevOps awarded to Harshit Mehta',
    title: 'Core DevOps Skills: Agile & DevOps',
    caption: 'Infosys Springboard · DevOps',
    issuer: 'Infosys Springboard',
    issuerUrl: 'https://verify.onwingspan.com/',
    issued: 'July 09, 2026',
    credentialId: 'Certificate QR code',
    description: 'Completed Core DevOps Skills: Agile & DevOps.',
    credentialUrl: 'https://verify.onwingspan.com/',
  },
];

const certificateSkills: Record<string, string[]> = {
  'OCI 2025 DevOps Professional': ['Oracle Cloud Infrastructure', 'DevOps on OCI'],
  'OCI 2025 Foundations Associate': ['OCI foundations', 'Cloud infrastructure fundamentals'],
  'NPTEL Cloud Computing': ['Cloud computing'],
  'AWS Academy Cloud Architecting': ['AWS Academy', 'Cloud architecting'],
  'Red Hat System Administration I': ['Red Hat System Administration I', 'RH124', '40 training hours'],
  'Red Hat System Administration II': ['Red Hat System Administration II', 'RH134', '40 training hours'],
  'AI Agents with MongoDB': ['Building AI agents with MongoDB'],
  'RAG Apps with MongoDB': ['Building RAG apps with MongoDB'],
  'MongoDB Vector Search': ['MongoDB Vector Search', 'Vector search fundamentals'],
  'Physical Computing & Circuits': ['Physical computing', 'Electronic circuits'],
  'I2OR Young Innovator Mindset': ['Young innovator mindset', 'Innovation mindset'],
  'The Bits and Bytes of Computer Networking': ['Computer networking'],
  'Introduction to Hardware and Operating Systems': ['Computer hardware', 'Operating systems'],
  'Problem Solving (Basic)': ['Problem Solving (Basic)'],
  'Master Generative AI & Generative AI Tools': ['Generative AI', 'Generative AI tools'],
  'ChatGPT-4 Prompt Engineering': ['ChatGPT-4 prompt engineering', 'Generative AI', 'LLMs'],
  'Build Generative AI Apps with No-Code Tools': ['Generative AI apps', 'No-code tools'],
  'Computational Theory': ['Computational theory', 'Language principles', 'Finite automata theory'],
  '50 Days Badge 2026': ['Solved problems 50+ days in 2026'],
  'AI for Everyone': ['AI fundamentals', 'Applying AI basics'],
  'Journey to Cloud: Orchestrating your Solution': ['Journey to Cloud', 'Cloud solution orchestration'],
  'Core DevOps Skills: Agile & DevOps': ['Core DevOps skills', 'Agile', 'DevOps'],
};

export function CertificateCarousel() {
  const [openedIndex, setOpenedIndex] = useState<number | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const opened = openedIndex === null ? null : certificates[openedIndex];

  const changeOpenedCertificate = (nextIndex: number) => {
    if (openedIndex !== null && openedIndex !== nextIndex) playCertificateSlideSound();
    setOpenedIndex(nextIndex);
  };

  useEffect(() => {
    if (openedIndex === null) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButton.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenedIndex(null);
      if (event.key === 'ArrowRight' && openedIndex !== null) {
        playCertificateSlideSound();
        setOpenedIndex((openedIndex + 1) % certificates.length);
      }
      if (event.key === 'ArrowLeft' && openedIndex !== null) {
        playCertificateSlideSound();
        setOpenedIndex((openedIndex - 1 + certificates.length) % certificates.length);
      }
      if (event.key === 'Tab') {
        const modal = document.querySelector<HTMLElement>('.certificate-dialog');
        const focusable = modal?.querySelectorAll<HTMLElement>('button:not(:disabled), a[href]');
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previouslyFocused?.focus();
    };
  }, [openedIndex]);

  return (
    <>
      <SmearCarousel items={certificates} onOpen={setOpenedIndex} onActiveChange={() => playCertificateSlideSound()} smear={0.35} flare={0.4} depth={0.18} spacing={1.1} radius={14} aspectRatio={1.3} className="certificate-smear" />
      {opened && (
        <div className="certificate-lightbox" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setOpenedIndex(null); }}>
          <div className="certificate-dialog" role="dialog" aria-modal="true" aria-labelledby="certificate-dialog-title">
            <button ref={closeButton} type="button" className="certificate-dialog-close" onClick={() => setOpenedIndex(null)} aria-label="Close certificate"><X size={21} /></button>
            <aside key={`details-${openedIndex}`} className="certificate-details-frame" aria-label="Certificate details">
              <svg className="certificate-details-outline" viewBox="0 0 600 520" preserveAspectRatio="none" aria-hidden="true">
                <path className="certificate-details-path base" d="M14 22 Q28 9 48 17 Q80 10 112 17 T176 16 T240 18 T304 15 T368 18 T432 16 T496 18 T550 15 Q581 12 586 34 Q593 65 586 98 T588 164 T586 230 T588 296 T586 362 T588 428 T584 484 Q590 505 566 509 Q534 516 502 509 T438 510 T374 508 T310 511 T246 509 T182 511 T118 509 T54 511 Q24 516 17 494 Q11 462 18 430 T16 364 T18 298 T16 232 T18 166 T16 100 T17 45 Q10 29 14 22 Z" />
                <path className="certificate-details-path runner" d="M14 22 Q28 9 48 17 Q80 10 112 17 T176 16 T240 18 T304 15 T368 18 T432 16 T496 18 T550 15 Q581 12 586 34 Q593 65 586 98 T588 164 T586 230 T588 296 T586 362 T588 428 T584 484 Q590 505 566 509 Q534 516 502 509 T438 510 T374 508 T310 511 T246 509 T182 511 T118 509 T54 511 Q24 516 17 494 Q11 462 18 430 T16 364 T18 298 T16 232 T18 166 T16 100 T17 45 Q10 29 14 22 Z" />
              </svg>
              <div className="certificate-details-content">
                <span className="certificate-details-kicker">CERTIFICATE DETAILS</span>
                <h2 id="certificate-dialog-title">{opened.title}</h2>
                <p className="certificate-details-description">{opened.description}</p>
                <dl>
                  <div><dt>Issuing organization</dt><dd>{opened.issuerUrl ? <a className="certificate-issuer-link" href={opened.issuerUrl} target="_blank" rel="noreferrer">{opened.issuer}<ExternalLink size={14} /></a> : opened.issuer}</dd></div>
                  {opened.issued && <div><dt>Issue date</dt><dd>{opened.issued}</dd></div>}
                  {opened.validUntil && <div><dt>Valid until</dt><dd>{opened.validUntil}</dd></div>}
                  {opened.program && <div><dt>Program</dt><dd>{opened.program}</dd></div>}
                  {opened.details?.map((detail) => <div key={detail.label}><dt>{detail.label}</dt><dd>{detail.value}</dd></div>)}
                  <div><dt>Credential ID</dt><dd>{opened.credentialId}</dd></div>
                </dl>
                <section className="certificate-earned-skills" aria-label="Skills earned from this certificate">
                  <h3>Skills earned</h3>
                  <div>{(opened.title ? certificateSkills[opened.title] ?? [] : []).map((skill) => <span key={skill}>#{skill}</span>)}</div>
                </section>
                {opened.credentialUrl && <a className="certificate-verify-link" href={opened.credentialUrl} target="_blank" rel="noreferrer">View credential <ExternalLink size={15} /></a>}
              </div>
            </aside>
            <div key={`preview-${openedIndex}`} className="certificate-dialog-preview">
              {opened.pdfUrl
                ? <iframe src={opened.pdfUrl} title={`${opened.title} certificate`} />
                : <img src={opened.src} alt={opened.alt} />}
            </div>
            <button type="button" className="certificate-dialog-nav certificate-dialog-prev" onClick={() => changeOpenedCertificate((openedIndex! - 1 + certificates.length) % certificates.length)} aria-label="Previous certificate"><ArrowLeft size={19} /></button>
            <button type="button" className="certificate-dialog-nav certificate-dialog-next" onClick={() => changeOpenedCertificate((openedIndex! + 1) % certificates.length)} aria-label="Next certificate"><ArrowRight size={19} /></button>
          </div>
        </div>
      )}
    </>
  );
}
