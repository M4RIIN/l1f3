export interface Identity {
  handle: string;
  firstName: string;
  role: string;
  tagline: string;
  introduction: string;
  facts: Fact[];
}

export interface Fact {
  value: string;
  label: string;
}

export interface Experience {
  period: string;
  organisation: string;
  title: string;
  summary: string;
}

export interface Project {
  code: string;
  year: string;
  title: string;
  summary: string;
  stack: string[];
}

export interface BlogPost {
  date: string;
  topic: string;
  title: string;
  summary: string;
  readingMinutes: number;
}

export const MAX_SKILL_LEVEL = 5;

export interface Skill {
  name: string;
  level: number;
}

export interface SkillGroup {
  label: string;
  skills: Skill[];
}

export interface ContactDetails {
  email: string;
  availability: string;
}

export interface Portfolio {
  identity: Identity;
  experiences: Experience[];
  posts: BlogPost[];
  projects: Project[];
  skillGroups: SkillGroup[];
  contact: ContactDetails;
}
