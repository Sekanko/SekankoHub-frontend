import { TechVariant } from './tech';

export interface ProjectDescription {
  pl: string;
  en: string;
}

export interface Project {
  id: string;
  type: 'frontend' | 'backend' | 'fullstack';
  title: string;
  desc: ProjectDescription;
  stack: TechVariant[];
  githubUrl?: string;
  liveUrl?: string;
}
