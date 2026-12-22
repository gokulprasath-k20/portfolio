export type SkillCategory = 'frontend' | 'backend' | 'ai' | 'creative';

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image?: string;
  hasImage?: boolean;
  previewVariant: 'funhub' | 'nexus' | 'skilltojob' | 'tgstreams' | 'zentrix';
  featured?: boolean;
  tags: string[];
  highlights: string[];
  architectureNote?: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface Skill {
  name: string;
  category: SkillCategory;
  groupLabel?: string;
}

export interface Experience {
  company: string;
  position: string;
  period: string;
  location?: string;
  description: string[];
  technologies: string[];
}

export interface Contact {
  email: string;
  phone?: string;
  linkedin?: string;
  github?: string;
  twitter?: string;
  location?: string;
}
