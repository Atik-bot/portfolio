import raw from "./portfolio.json";

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProjectLink {
  url: string;
  label: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  year: string;
  category: string;
  technologies: string[];
  images: ProjectImage[];
  links: ProjectLink[];
  details: string[];
  featuredPriority: number;
  hasValidScreenshot: boolean;
}

export interface Education {
  years: string;
  degree: string;
  school: string;
  detail: string;
}

export interface ResearchEntry {
  id: string;
  title: string;
  year: string;
  abstract: string;
  details: { title: string; body: string }[];
  tags: string[];
  /** Headline figures; every value is quoted from the Results text. */
  metrics: { value: string; label: string }[];
  /** The matching entry in `projects`, for its source link. */
  projectId: string;
}

export interface Experience {
  company: string;
  position: string;
  startDate: string;
  endDate: string | null;
  current: boolean;
  description: string;
  /** Empty arrays are hidden in the UI. Add items here to show them. */
  responsibilities: string[];
  technologies: string[];
  achievements: string[];
  website: string | null;
}

export interface Portfolio {
  name: string;
  shortName: string;
  role: string;
  company: string;
  email: string;
  phone: string;
  location: string;
  github: string;
  linkedin: string;
  resume: string;
  about: string[];
  projects: Project[];
  education: Education[];
  research: ResearchEntry[];
  experience: Experience[];
  certification: string;
}

const portfolio = raw as unknown as Portfolio;

/** Projects ordered by the curated priority in portfolio.json (lower = earlier). */
export const projectsByPriority = [...portfolio.projects].sort(
  (a, b) => a.featuredPriority - b.featuredPriority,
);

export default portfolio;
