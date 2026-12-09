import {
  Award,
  Bot,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  Globe,
  ShieldCheck,
  Terminal,
  Webhook,
} from 'lucide-react';
import { FaAws, FaCss3Alt, FaJava } from 'react-icons/fa6';
import {
  SiApachemaven,
  SiC,
  SiCodechef,
  SiCodeforces,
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
  SiMysql,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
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
  // Coding Platforms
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

  // Programming Languages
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

  // Frameworks & Web
  'react.js': {
    color: '#61DAFB',
    render: (cls) => <SiReact className={cls} style={{ color: '#61DAFB' }} />,
  },
  'spring boot': {
    color: '#6DB33F',
    render: (cls) => <SiSpringboot className={cls} style={{ color: '#6DB33F' }} />,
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

  // Databases & Cloud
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

  // Developer Platforms & Tools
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

  // Project / Cert Badges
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
    render: (cls) => <ShieldCheck className={cls} style={{ color: '#34D399' }} />,
  },
  eduskills: {
    color: '#C2A4FF',
    render: (cls) => <ShieldCheck className={cls} style={{ color: '#C2A4FF' }} />,
  },
  ibm: {
    color: '#38BDF8',
    render: (cls) => <Cloud className={cls} style={{ color: '#38BDF8' }} />,
  },
  cambridge: {
    color: '#FBBF24',
    render: (cls) => <Award className={cls} style={{ color: '#FBBF24' }} />,
  },
};

export function getBrandMeta(name: string): BrandMeta {
  const key = name.trim().toLowerCase();
  if (BRAND_MAP[key]) return BRAND_MAP[key];
  if (key.includes('aicte')) return BRAND_MAP.aicte;
  if (key.includes('eduskills')) return BRAND_MAP.eduskills;
  if (key.includes('ibm')) return BRAND_MAP.ibm;
  if (key.includes('cambridge')) return BRAND_MAP.cambridge;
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
