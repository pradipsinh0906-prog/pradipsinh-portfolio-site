export type ProjectCategory = 'All' | 'AI' | 'Web' | 'Android';

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  image?: string;
  github?: string;
  featured: boolean;
  features: string[];
  problem?: string;
  solution?: string;
  challenges?: string[];
  learned?: string[];
  badge?: string;
  mockupSnippet?: string;
  liveDemo?: string;
  liveLabel?: string;
  downloadUrl?: string;
  downloadNote?: string;
}

export type SkillCategory =
  | 'Programming Languages'
  | 'Backend Development'
  | 'Frontend Development'
  | 'Database'
  | 'Tools & Workflow'
  | 'AI & Automation';

export interface Skill {
  name: string;
  category: SkillCategory;
  iconName: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  responsibilities: string[];
  technologies: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  field?: string;
}

export interface CertificationItem {
  title: string;
  year: string;
  issuer: string;
  notes?: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  iconName: string;
  tags: string[];
}

export interface HeroStat {
  value: string;
  label: string;
  highlight: string;
}

export interface QuickProfileCard {
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
}

export interface GitHubRepoItem {
  name: string;
  description: string;
  language: string;
  url: string;
  liveUrl?: string;
  topics: string[];
}
