import type { ReactNode } from 'react';
import {
  Aperture,
  BarChart3,
  BrainCircuit,
  Building2,
  Cloud,
  Compass,
  Cpu,
  Database,
  Film,
  FlaskConical,
  GitFork,
  Globe,
  HeartPulse,
  Landmark,
  Laptop,
  Layers,
  Network,
  Radio,
  Scale,
  Smartphone,
  Terminal,
} from 'lucide-react';

interface SubjectMeta {
  tag: string;
  renderIcon: () => ReactNode;
}

function JavaLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 text-primary-dark" fill="none" aria-hidden="true">
      {/* Steam lines */}
      <path
        d="M9.5 3.5c-.9 1.1.9 1.9 0 3M13 2.5c-1.1 1.2 1 2.2 0 3.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Coffee cup body */}
      <path
        d="M6.5 9.5h9v3.2a4.5 4.5 0 0 1-9 0V9.5Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      {/* Cup handle */}
      <path
        d="M15.5 10.2h1.6a1.6 1.6 0 0 1 0 3.2h-1.6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Saucer rings */}
      <path
        d="M5 19.2c2.5.8 9.5.8 12.2 0M7 21.2c2 .5 6.2.5 8.2 0"
        stroke="var(--primary-dark)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PythonLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
      {/* Upper snake */}
      <path
        d="M11.9 3C8.8 3 9 4.4 9 4.4V6h3v.7H7.2S5 6.4 5 9.5s2 3 2 3h1.3v-1.7s-.1-1.9 1.9-1.9h3.4s1.8.1 1.8-1.7V4.6S15.6 3 11.9 3Zm-1.4 1.1a.6.6 0 1 1 0 1.2.6.6 0 0 1 0-1.2Z"
        fill="var(--accent)"
      />
      {/* Lower snake */}
      <path
        d="M12.1 21c3.1 0 2.9-1.4 2.9-1.4V18h-3v-.7h4.8s2.2.3 2.2-2.8-2-3-2-3h-1.3v1.7s.1 1.9-1.9 1.9h-3.4s-1.8-.1-1.8 1.7v2.6S8.4 21 12.1 21Zm1.4-1.1a.6.6 0 1 1 0-1.2.6.6 0 0 1 0 1.2Z"
        fill="var(--primary)"
      />
    </svg>
  );
}

function CLanguageLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
      {/* ANSI C Hexagon Emblem */}
      <path
        d="M12 2.5 20.2 7.25v9.5L12 21.5 3.8 16.75v-9.5L12 2.5Z"
        stroke="var(--accent)"
        strokeWidth="1.75"
        strokeLinejoin="round"
        fill="var(--primary)"
        fillOpacity="0.25"
      />
      <path
        d="M15.2 9.4a4.2 4.2 0 1 0 0 5.2"
        stroke="var(--accent)"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

function getSubjectMeta(courseName: string): SubjectMeta {
  const n = courseName.toLowerCase();

  if (n.includes('java')) {
    return { tag: 'Java Ecosystem · IT', renderIcon: () => <JavaLogo /> };
  }
  if (n.includes('python')) {
    return {
      tag: n.includes('lab') ? 'Python Laboratory' : 'Python Programming',
      renderIcon: () => <PythonLogo />,
    };
  }
  if (n.includes('programming in c') || n.startsWith('c programming')) {
    return {
      tag: n.includes('lab') ? 'C Systems Lab' : 'ANSI C Language',
      renderIcon: () => <CLanguageLogo />,
    };
  }
  if (n.includes('full stack')) {
    return {
      tag: 'Full Stack · Naan Mudhalvan',
      renderIcon: () => <Layers className="h-5 w-5 text-primary-dark" strokeWidth={1.8} />,
    };
  }
  if (n.includes('web technology')) {
    return {
      tag: 'Web Standards & HTTP',
      renderIcon: () => <Globe className="h-5 w-5 text-primary-dark" strokeWidth={1.8} />,
    };
  }
  if (n.includes('dbms') || n.includes('database management')) {
    return {
      tag: n.includes('lab') ? 'SQL & Database Lab' : 'Relational Databases',
      renderIcon: () => <Database className="h-5 w-5 text-primary-dark" strokeWidth={1.8} />,
    };
  }
  if (n.includes('grid and cloud')) {
    return {
      tag: n.includes('lab') ? 'Cloud Computing Lab' : 'Distributed Cloud Systems',
      renderIcon: () => <Cloud className="h-5 w-5 text-primary-dark" strokeWidth={1.8} />,
    };
  }
  if (n.includes('data science laboratory')) {
    return {
      tag: 'Analytics Laboratory',
      renderIcon: () => <FlaskConical className="h-5 w-5 text-primary-dark" strokeWidth={1.8} />,
    };
  }
  if (n.includes('data science') || n.includes('data mining')) {
    return {
      tag: 'Data Science & Analytics',
      renderIcon: () => <BarChart3 className="h-5 w-5 text-primary-dark" strokeWidth={1.8} />,
    };
  }
  if (n.includes('image processing')) {
    return {
      tag: 'Vision & Image Systems',
      renderIcon: () => <Aperture className="h-5 w-5 text-primary-dark" strokeWidth={1.8} />,
    };
  }
  if (n.includes('data structures')) {
    return {
      tag: 'Algorithms & Structures',
      renderIcon: () => <GitFork className="h-5 w-5 text-primary-dark" strokeWidth={1.8} />,
    };
  }
  if (n.includes('high speed networks') || n.includes('computer networks')) {
    return {
      tag: 'Computer Networking',
      renderIcon: () => <Network className="h-5 w-5 text-primary-dark" strokeWidth={1.8} />,
    };
  }
  if (n.includes('mobile and pervasive')) {
    return {
      tag: 'Ubiquitous Computing',
      renderIcon: () => <Smartphone className="h-5 w-5 text-primary-dark" strokeWidth={1.8} />,
    };
  }
  if (n.includes('mobile communication')) {
    return {
      tag: 'Wireless Communications · IT',
      renderIcon: () => <Radio className="h-5 w-5 text-primary-dark" strokeWidth={1.8} />,
    };
  }
  if (n.includes('architecture') || n.includes('organization')) {
    return {
      tag: 'Hardware & Architecture',
      renderIcon: () => <Cpu className="h-5 w-5 text-primary-dark" strokeWidth={1.8} />,
    };
  }
  if (n.includes('ethics and ai')) {
    return {
      tag: 'Artificial Intelligence · LIT',
      renderIcon: () => <BrainCircuit className="h-5 w-5 text-primary-dark" strokeWidth={1.8} />,
    };
  }
  if (n.includes('intellectual property')) {
    return {
      tag: 'Patent & IP Law',
      renderIcon: () => <Scale className="h-5 w-5 text-primary-dark" strokeWidth={1.8} />,
    };
  }
  if (n.includes('information management') || n.includes('enterprise resource')) {
    return {
      tag: 'MBA · Enterprise Systems',
      renderIcon: () => <Building2 className="h-5 w-5 text-primary-dark" strokeWidth={1.8} />,
    };
  }
  if (n.includes('history of science')) {
    return {
      tag: 'Scientific Heritage',
      renderIcon: () => <Landmark className="h-5 w-5 text-primary-dark" strokeWidth={1.8} />,
    };
  }
  if (n.includes('film appreciation')) {
    return {
      tag: 'Media & Cinema Studies',
      renderIcon: () => <Film className="h-5 w-5 text-primary-dark" strokeWidth={1.8} />,
    };
  }
  if (n.includes('nutrition')) {
    return {
      tag: 'Health & Wellness',
      renderIcon: () => <HeartPulse className="h-5 w-5 text-primary-dark" strokeWidth={1.8} />,
    };
  }
  if (n.includes('human values')) {
    return {
      tag: 'Ethics & Humanities',
      renderIcon: () => <Compass className="h-5 w-5 text-primary-dark" strokeWidth={1.8} />,
    };
  }
  if (n.includes('fundamentals of computing')) {
    return {
      tag: 'Foundational Computing',
      renderIcon: () => <Laptop className="h-5 w-5 text-primary-dark" strokeWidth={1.8} />,
    };
  }

  return {
    tag: 'Core Computer Science',
    renderIcon: () => <Terminal className="h-5 w-5 text-primary-dark" strokeWidth={1.8} />,
  };
}

export function SubjectLogoCard({ title }: { title: string }) {
  const { tag, renderIcon } = getSubjectMeta(title);

  return (
    <div className="editorial-card flex items-center gap-3.5 bg-white p-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-light-blue">
        {renderIcon()}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold leading-snug text-text">{title}</p>
        <p className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.12em] text-text/72">
          {tag}
        </p>
      </div>
    </div>
  );
}
