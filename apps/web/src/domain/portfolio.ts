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

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface ContactDetails {
  email: string;
  availability: string;
}

export interface Portfolio {
  identity: Identity;
  experiences: Experience[];
  projects: Project[];
  skillGroups: SkillGroup[];
  contact: ContactDetails;
}
