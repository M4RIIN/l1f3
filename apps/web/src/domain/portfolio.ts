export interface Identity {
  handle: string;
  firstName: string;
  role: string;
  tagline: string;
  introduction: string;
  biography: string[];
  facts: Fact[];
}

export interface Fact {
  value: string;
  label: string;
}

export interface Insight {
  heading: string;
  text: string;
}

export interface Experience {
  slug: string;
  period: string;
  organisation: string;
  title: string;
  summary: string;
  insights: Insight[];
  stack: string[];
}

export interface Chapter {
  heading: string;
  paragraphs: string[];
}

export interface JournalEntry {
  slug: string;
  date: string;
  publishedOn: string;
  topic: string;
  title: string;
  summary: string;
  chapters: Chapter[];
  tags: string[];
  readingMinutes: number;
}

export interface Project {
  slug: string;
  code: string;
  year: string;
  title: string;
  summary: string;
  chapters: Chapter[];
  stack: string[];
}

export const MAX_SKILL_LEVEL = 5;

export interface Skill {
  name: string;
  level: number;
  note: string;
  relatedTo?: string[];
}

export interface SkillGroup {
  slug: string;
  label: string;
  relatedTo?: string[];
  skills: Skill[];
}

export interface ContactDetails {
  email: string;
  availability: string;
  responseTime: string;
  location: string;
  topics: string[];
}

export interface Portfolio {
  identity: Identity;
  experiences: Experience[];
  journal: JournalEntry[];
  projects: Project[];
  skillGroups: SkillGroup[];
  contact: ContactDetails;
}
