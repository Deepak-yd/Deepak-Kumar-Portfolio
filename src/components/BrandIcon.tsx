import {
  Bot,
  Code2,
  Cpu,
  Database,
  FileCode2,
  Globe,
  Network,
  Server,
  Terminal,
  Webhook,
} from 'lucide-react';
import { FaAws, FaCss3Alt, FaJava } from 'react-icons/fa6';
import {
  SiApachemaven,
  SiC,
  SiCodechef,
  SiCodeforces,
  SiCoursera,
  SiCplusplus,
  SiDocker,
  SiFastapi,
  SiGit,
  SiGithub,
  SiHackerrank,
  SiHtml5,
  SiIntellijidea,
  SiJavascript,
  SiJsonwebtokens,
  SiLeetcode,
  SiLinux,
  SiMeta,
  SiMysql,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiSiemens,
  SiSpringboot,
  SiSpringsecurity,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

export interface BrandMeta {
  color: string;
  render: (className?: string) => React.ReactNode;
}

const BRAND_MAP: Record<string, BrandMeta> = {
  leetcode: {
    color: '#FFA116',
    render: (cls) => <SiLeetcode className={cls} style={{ color: '#FFA116' }} />,
  },
  codechef: {
    color: '#D4A373',
    render: (cls) => <SiCodechef className={cls} style={{ color: '#E2B07E' }} />,
  },
  codeforces: {
    color: '#38BDF8',
    render: (cls) => <SiCodeforces className={cls} style={{ color: '#38BDF8' }} />,
  },
  hackerrank: {
    color: '#00EA64',
    render: (cls) => <SiHackerrank className={cls} style={{ color: '#00EA64' }} />,
  },

  java: {
    color: '#F89820',
    render: (cls) => <FaJava className={cls} style={{ color: '#F89820' }} />,
  },
  python: {
    color: '#3776AB',
    render: (cls) => <SiPython className={cls} style={{ color: '#FFD43B' }} />,
  },
  c: {
    color: '#659AD2',
    render: (cls) => <SiC className={cls} style={{ color: '#659AD2' }} />,
  },
  'c++': {
    color: '#00599C',
    render: (cls) => <SiCplusplus className={cls} style={{ color: '#38BDF8' }} />,
  },
  javascript: {
    color: '#F7DF1E',
    render: (cls) => <SiJavascript className={cls} style={{ color: '#F7DF1E' }} />,
  },
  typescript: {
    color: '#3178C6',
    render: (cls) => <SiTypescript className={cls} style={{ color: '#60A5FA' }} />,
  },
  sql: {
    color: '#38BDF8',
    render: (cls) => <Database className={cls} style={{ color: '#38BDF8' }} />,
  },

  'react.js': {
    color: '#61DAFB',
    render: (cls) => <SiReact className={cls} style={{ color: '#61DAFB' }} />,
  },
  'spring boot': {
    color: '#6DB33F',
    render: (cls) => <SiSpringboot className={cls} style={{ color: '#6DB33F' }} />,
  },
  'spring cloud gateway': {
    color: '#6DB33F',
    render: (cls) => <Network className={cls} style={{ color: '#4ADE80' }} />,
  },
  'netflix eureka': {
    color: '#38BDF8',
    render: (cls) => <Server className={cls} style={{ color: '#38BDF8' }} />,
  },
  'spring security': {
    color: '#6DB33F',
    render: (cls) => <SiSpringsecurity className={cls} style={{ color: '#4ADE80' }} />,
  },
  jwt: {
    color: '#FB015B',
    render: (cls) => <SiJsonwebtokens className={cls} style={{ color: '#F472B6' }} />,
  },
  'tailwind css': {
    color: '#06B6D4',
    render: (cls) => <SiTailwindcss className={cls} style={{ color: '#22D3EE' }} />,
  },
  html5: {
    color: '#E34F26',
    render: (cls) => <SiHtml5 className={cls} style={{ color: '#F97316' }} />,
  },
  css3: {
    color: '#1572B6',
    render: (cls) => <FaCss3Alt className={cls} style={{ color: '#60A5FA' }} />,
  },
  'rest apis': {
    color: '#C2A4FF',
    render: (cls) => <Webhook className={cls} style={{ color: '#C2A4FF' }} />,
  },
  'backend apis': {
    color: '#C2A4FF',
    render: (cls) => <Webhook className={cls} style={{ color: '#C2A4FF' }} />,
  },
  fastapi: {
    color: '#009688',
    render: (cls) => <SiFastapi className={cls} style={{ color: '#2DD4BF' }} />,
  },

  postgresql: {
    color: '#4169E1',
    render: (cls) => <SiPostgresql className={cls} style={{ color: '#60A5FA' }} />,
  },
  'postgresql (pgvector)': {
    color: '#4169E1',
    render: (cls) => <SiPostgresql className={cls} style={{ color: '#60A5FA' }} />,
  },
  mysql: {
    color: '#4479A1',
    render: (cls) => <SiMysql className={cls} style={{ color: '#38BDF8' }} />,
  },
  database: {
    color: '#38BDF8',
    render: (cls) => <Database className={cls} style={{ color: '#38BDF8' }} />,
  },
  aws: {
    color: '#FF9900',
    render: (cls) => <FaAws className={cls} style={{ color: '#FF9900' }} />,
  },
  docker: {
    color: '#2496ED',
    render: (cls) => <SiDocker className={cls} style={{ color: '#38BDF8' }} />,
  },
  linux: {
    color: '#FCC624',
    render: (cls) => <SiLinux className={cls} style={{ color: '#FACC15' }} />,
  },

  git: {
    color: '#F05032',
    render: (cls) => <SiGit className={cls} style={{ color: '#F97316' }} />,
  },
  github: {
    color: '#EAE5EC',
    render: (cls) => <SiGithub className={cls} style={{ color: '#EAE5EC' }} />,
  },
  'vs code': {
    color: '#007ACC',
    render: (cls) => <VscVscode className={cls} style={{ color: '#38BDF8' }} />,
  },
  'intellij idea': {
    color: '#FE315D',
    render: (cls) => <SiIntellijidea className={cls} style={{ color: '#FB7185' }} />,
  },
  postman: {
    color: '#FF6C37',
    render: (cls) => <SiPostman className={cls} style={{ color: '#FB923C' }} />,
  },
  maven: {
    color: '#C71A36',
    render: (cls) => <SiApachemaven className={cls} style={{ color: '#F472B6' }} />,
  },

  iot: {
    color: '#34D399',
    render: (cls) => <Cpu className={cls} style={{ color: '#34D399' }} />,
  },
  'embedded systems': {
    color: '#2DD4BF',
    render: (cls) => <Terminal className={cls} style={{ color: '#2DD4BF' }} />,
  },
  'hardware-software integration': {
    color: '#C2A4FF',
    render: (cls) => <Code2 className={cls} style={{ color: '#C2A4FF' }} />,
  },
  'full-stack': {
    color: '#C2A4FF',
    render: (cls) => <Globe className={cls} style={{ color: '#C2A4FF' }} />,
  },
  'ai / ml': {
    color: '#38BDF8',
    render: (cls) => <Bot className={cls} style={{ color: '#38BDF8' }} />,
  },
  aicte: {
    color: '#34D399',
    render: (cls) => (
      <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" stroke="#34D399" strokeWidth="1.75" />
        <path
          d="M12 4.5v15M4.5 12h15M6.7 6.7l10.6 10.6M17.3 6.7L6.7 17.3"
          stroke="#67E8F9"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <circle cx="12" cy="12" r="3.2" fill="#0B1120" stroke="#34D399" strokeWidth="1.6" />
      </svg>
    ),
  },
  eduskills: {
    color: '#A78BFA',
    render: (cls) => (
      <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
        <path
          d="M12 2.8L20 7.4v9.2L12 21.2 4 16.6V7.4L12 2.8z"
          stroke="#A78BFA"
          strokeWidth="1.8"
          fill="rgba(167,139,250,0.12)"
        />
        <path
          d="M8.5 11.2L12 9l3.5 2.2M8.5 14.2L12 16.4l3.5-2.2"
          stroke="#38BDF8"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  ibm: {
    color: '#0F62FE',
    render: (cls) => (
      <svg viewBox="0 0 64 26" className={cls} fill="none" aria-hidden="true">
        <path
          fill="#38BDF8"
          d="M0 1h12v2.2H0zm0 3.6h12v2.2H0zm2.4 3.6h7.2v2.2H2.4zm0 3.6h7.2V14H2.4zm0 3.6h7.2v2.2H2.4zM0 19h12v2.2H0zm0 3.6h12v2.2H0zM15 1h16.5c2 0 3.5.7 4.4 2.2H15zm0 3.6h22.2v2.2H15zm2.4 3.6h7.2v2.2h-7.2zm12.8 0h7.4c-.3 1-.9 1.7-1.8 2.2h-5.6zm-12.8 3.6h17.8c1.4.4 2.3 1.1 2.8 2.2H17.4zm0 3.6h7.2v2.2h-7.2zm12.8 0h7.8v2.2h-7.8zM15 19h22.6c-.4 1-1.1 1.7-2 2.2H15zm0 3.6h16.5c1.8 0 3.2-.6 4.1-1.8H15zM41 1h8.8l1.2 2.2H41zm13.2 0H63v2.2h-8.8zM41 4.6h10.2l1.2 2.2H41zm11.6 0H63v2.2H52.6zM43.2 8.2h6.6l.9 2.2h-7.5zm10.6 0h7.2v2.2h-7.2zm-10.6 3.6h17.8v2.2H43.2zm0 3.6h7.2v2.2h-7.2zm10.6 0h7.2v2.2h-7.2zM41 19h9.4v2.2H41zm13.4 0H63v2.2h-8.6zM41 22.6h9.4v2.2H41zm13.4 0H63v2.2h-8.6z"
        />
      </svg>
    ),
  },
  coursera: {
    color: '#0056D2',
    render: (cls) => <SiCoursera className={cls} style={{ color: '#38BDF8' }} />,
  },
  cambridge: {
    color: '#DC2626',
    render: (cls) => (
      <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
        <path
          d="M4.5 3.5h15v8.2c0 5-3.2 8.1-7.5 9.8-4.3-1.7-7.5-4.8-7.5-9.8V3.5z"
          fill="#7F1D1D"
          stroke="#FBBF24"
          strokeWidth="1.5"
        />
        <path d="M12 4.5v16M5.5 11.2h13" stroke="#FDE68A" strokeWidth="1.6" />
        <rect x="6.8" y="5.8" width="3.5" height="3.5" rx="0.6" fill="#F59E0B" opacity="0.85" />
        <rect x="13.7" y="5.8" width="3.5" height="3.5" rx="0.6" fill="#F59E0B" opacity="0.85" />
        <circle cx="8.5" cy="14.5" r="1.4" fill="#FDE68A" />
        <circle cx="15.5" cy="14.5" r="1.4" fill="#FDE68A" />
      </svg>
    ),
  },
  meta: {
    color: '#0081FB',
    render: (cls) => <SiMeta className={cls} style={{ color: '#38BDF8' }} />,
  },
  siemens: {
    color: '#009999',
    render: (cls) => <SiSiemens className={cls} style={{ color: '#2DD4BF' }} />,
  },
  codec: {
    color: '#0EA5E9',
    render: (cls) => (
      <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9.2" stroke="#38BDF8" strokeWidth="1.5" fill="rgba(14,165,233,0.12)" />
        <ellipse cx="12" cy="12" rx="4.4" ry="9.2" stroke="#0EA5E9" strokeWidth="1.2" />
        <ellipse cx="12" cy="12" rx="9.2" ry="4" stroke="#7DD3FC" strokeWidth="1.1" />
        <path d="M12 2.8v18.4" stroke="#38BDF8" strokeWidth="1.1" />
      </svg>
    ),
  },
  sih: {
    color: '#F97316',
    render: (cls) => (
      <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
        <path
          d="M12 2.6a6.2 6.2 0 0 0-3.8 11.1c.7.5 1.2 1.3 1.3 2.2h5c.1-.9.6-1.7 1.3-2.2A6.2 6.2 0 0 0 12 2.6z"
          fill="rgba(249,115,22,0.18)"
          stroke="#FB923C"
          strokeWidth="1.6"
        />
        <path d="M9.6 18.2h4.8M10.2 20.8h3.6" stroke="#FBBF24" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M12 6.2v4.6M9.8 8.5h4.4" stroke="#22C55E" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  kl: {
    color: '#E11D48',
    render: (cls) => (
      <img
        src="/images/edu/kl-university.png"
        alt="KL University"
        className={`${cls} rounded-md bg-white object-contain p-0.5`}
        draggable={false}
      />
    ),
  },
};

export function getBrandMeta(name: string): BrandMeta {
  const key = name.trim().toLowerCase();
  if (BRAND_MAP[key]) return BRAND_MAP[key];
  if (key.includes('aicte')) return BRAND_MAP.aicte;
  if (key.includes('eduskills')) return BRAND_MAP.eduskills;
  if (key.includes('ibm')) return BRAND_MAP.ibm;
  if (key.includes('cambridge')) return BRAND_MAP.cambridge;
  if (key.includes('meta')) return BRAND_MAP.meta;
  if (key.includes('siemens')) return BRAND_MAP.siemens;
  if (key.includes('codec')) return BRAND_MAP.codec;
  if (key.includes('sih')) return BRAND_MAP.sih;
  if (key === 'kl' || key.includes('klu')) return BRAND_MAP.kl;
  return {
    color: '#C2A4FF',
    render: (cls) => <FileCode2 className={cls} style={{ color: '#C2A4FF' }} />,
  };
}

export function BrandIcon({
  name,
  className = 'h-4 w-4',
}: {
  name: string;
  className?: string;
}) {
  return <>{getBrandMeta(name).render(className)}</>;
}
