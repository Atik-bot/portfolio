import type { PointerEvent } from "react";
import { FiPlus } from "react-icons/fi";
import type { Project } from "../data/portfolio";
import { cssVars } from "../lib/cssVars";
import { externalLinks, linkIcon } from "../lib/projectLinks";
import { ProjectImageFrame, StackDiagram } from "./ProjectMedia";

interface Props {
  project: Project;
  index: number;
  variant: "feature" | "card";
  onOpen: (project: Project) => void;
}

// Pointer-following highlight; skipped for touch input.
const trackPointer = (event: PointerEvent<HTMLElement>) => {
  if (event.pointerType !== "mouse") return;
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
};

export default function ProjectCard({ project, index, variant, onOpen }: Props) {
  const cover = project.hasValidScreenshot ? project.images[0] : undefined;
  const titleId = `project-${project.id}-title`;
  const number = String(index + 1).padStart(2, "0");

  return (
    <article
      className={`project project--${variant}`}
      aria-labelledby={titleId}
      onPointerMove={trackPointer}
      data-reveal
      style={cssVars({ "--reveal-delay": variant === "card" ? index % 2 : 0 })}
    >
      <div className="project__visual">
        {cover ? (
          <ProjectImageFrame
            image={cover}
            whole={project.category === "Research"}
            sizes={variant === "feature" ? "(min-width: 960px) 60vw, 100vw" : "(min-width: 760px) 45vw, 100vw"}
          />
        ) : (
          <StackDiagram project={project} />
        )}
        <span className="project__open-hint mono" aria-hidden="true">
          <FiPlus /> Case study
        </span>
      </div>

      <div className="project__body">
        <p className="project__meta mono">
          <span className="accent">{number}</span>
          <span>{project.category}</span>
          {project.year && <span>{project.year}</span>}
        </p>

        <h3 id={titleId} className="project__title">
          {/* Stretched button: the whole card opens the case study. */}
          <button type="button" className="project__trigger" onClick={() => onOpen(project)} aria-haspopup="dialog">
            {project.name}
          </button>
        </h3>

        <p className="project__desc">{project.description}</p>

        <ul className="chips project__stack" aria-label="Technologies">
          {project.technologies.slice(0, variant === "feature" ? 7 : 4).map((tech) => (
            <li key={tech} className="chip">
              {tech}
            </li>
          ))}
          {variant === "card" && project.technologies.length > 4 && (
            <li className="chip">+{project.technologies.length - 4}</li>
          )}
        </ul>

        <div className="project__links">
          {externalLinks(project).map((link) => (
            <a key={link.url} className="project__link link" href={link.url} target="_blank" rel="noopener noreferrer">
              {linkIcon(link.url)}
              {link.label}
              <span className="visually-hidden"> for {project.name} (opens in a new tab)</span>
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
