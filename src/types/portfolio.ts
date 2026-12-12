export type Theme = 'light' | 'dark';

export type DesignStyle = 'bento' | 'studio';

export type SectionId = 'about' | 'skills' | 'experience' | 'projects' | 'contact';

export type SkillCategoryId = 'frontend' | 'mobile' | 'backend' | 'state-ui' | 'cloud-tools';

export type ProjectDomain = 'react' | 'mobile' | 'backend' | 'systems';

export interface ContactInfo {
  phone: string;
  phoneRaw: string;
  email: string;
  linkedin: string;
  linkedinDisplay: string;
}

export interface CareerStat {
  value: string;
  label: string;
}

export interface ArchitectureLayer {
  layer: string;
  stack: string;
  highlight: string;
}

export interface Profile {
  name: string;
  initials: string;
  role: string;
  headline: string;
  subheadline: string;
  yearsExperience: string;
  currentCompany: string;
  currentPeriod: string;
  locationNote: string;
  contact: ContactInfo;
  stats: CareerStat[];
  architectureLayers: ArchitectureLayer[];
}

export interface ExecutiveHighlight {
  title: string;
  description: string;
}

export interface SkillCategory {
  id: SkillCategoryId;
  label: string;
  summary: string;
  skills: string[];
}

export interface EmploymentEntry {
  id: string;
  company: string;
  role: string;
  period: string;
  current: boolean;
  location: string;
  projects: string[];
  summary: string;
  tech: string[];
}

export interface Project {
  id: string;
  title: string;
  shortTitle: string;
  client: string;
  role: string;
  duration: string;
  domains: ProjectDomain[];
  domainLabels: string[];
  techStack: string[];
  overview: string;
  impact: string;
  responsibilities: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
}

export interface AwardItem {
  title: string;
  year: string;
  detail: string;
}

export interface RecognitionAndEducation {
  education: Education;
  awards: AwardItem[];
}
