export type TechVariant =
  | 'java'
  | 'spring'
  | 'postgres'
  | 'linux'
  | 'docker'
  | 'python'
  | 'html'
  | 'css'
  | 'js';

export const TECH_DICTIONARY: Record<TechVariant, { label: string }> = {
  java: { label: 'JAVA' },
  spring: { label: 'SPRING' },
  postgres: { label: 'POSTGRES' },
  linux: { label: 'LINUX' },
  docker: { label: 'DOCKER' },
  python: { label: 'PYTHON' },
  html: { label: 'HTML' },
  css: { label: 'CSS' },
  js: { label: 'JS' },
};

export const CORE_TECH: TechVariant[] = ['java', 'spring', 'postgres'];
export const TOOLS_TECH: TechVariant[] = ['linux', 'docker', 'python', 'html', 'css', 'js'];

export function isTechVariant(value: string): value is TechVariant {
  return value in TECH_DICTIONARY;
}
