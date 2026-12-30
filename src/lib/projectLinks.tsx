import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import type { Project } from "../data/portfolio";

/** Links that leave the site (repositories, live demos); in-page "#..." links are excluded. */
export const externalLinks = (project: Project) => project.links.filter((link) => link.url.startsWith("http"));

export const linkIcon = (url: string) =>
  url.includes("github.com") ? <FiGithub aria-hidden="true" /> : <FiArrowUpRight aria-hidden="true" />;
