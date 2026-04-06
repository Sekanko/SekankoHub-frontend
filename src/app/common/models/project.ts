export interface Project {
  id: string;
  type: 'frontend' | 'backend' | 'fullstack';
  title: string;
  desc: string;
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
}
