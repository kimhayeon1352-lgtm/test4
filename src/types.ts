export interface Project {
  id: string;
  title: string;
  description: string;
  period: string;
  tags: string[];
  link?: string;
  contributions?: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
  achievements: string[];
}

export interface SkillCategory {
  id: string;
  category: string;
  skills: string[];
}

export interface Contact {
  email: string;
  phone: string;
  github: string;
  blog: string;
}

export interface ProfileData {
  name: string;
  englishName: string;
  title: string;
  avatar: string;
  aboutMe: string;
  tagline: string;
  strengths: string[];
  skills: SkillCategory[];
  experiences: Experience[];
  projects: Project[];
  contact: Contact;
}

export type ThemePreset = 'classic' | 'warm' | 'dark';
