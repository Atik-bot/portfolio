import { useCallback, useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { projectsByPriority, type Project } from "../data/portfolio";
import { cssVars } from "../lib/cssVars";
import { externalLinks } from "../lib/projectLinks";
import ProjectCard from "./ProjectCard";
import ProjectDialog from "./ProjectDialog";
import SectionHead from "./SectionHead";
import "./Projects.css";

const FEATURED_COUNT = 3;
const ARCHIVE_IDS = new Set(["advertising-analytics", "stranger-things"]);

// Featured: the top projects (by priority) that have screenshots.
const featured = projectsByPriority.filter((p) => p.hasValidScreenshot).slice(0, FEATURED_COUNT);
const featuredIds = new Set(featured.map((p) => p.id));
const grid = projectsByPriority.filter((p) => !featuredIds.has(p.id) && !ARCHIVE_IDS.has(p.id));
const archive = projectsByPriority.filter((p) => ARCHIVE_IDS.has(p.id));

export default function Projects() {
  const [open, setOpen] = useState<Project | null>(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <section className="section projects" id="work" aria-labelledby="work-title">
      <div className="container">
        <SectionHead
          index="03"
          label="Selected work"
          id="work-title"
          title={
            <>
              Shipped platforms, <span className="serif">research code</span> and one piece of hardware.
            </>
          }
          intro={`${projectsByPriority.length} projects across client work, full-stack systems, machine-learning research and HCI. Open any of them for the full case study.`}
        />

        <div className="projects__featured">
          {featured.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} variant="feature" onOpen={setOpen} />
          ))}
        </div>

        <div className="projects__grid">
          {grid.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i + FEATURED_COUNT} variant="card" onOpen={setOpen} />
          ))}
        </div>

        {archive.length > 0 && (
          <div className="archive">
            <h3 className="mono archive__title" data-reveal>
              Also in the archive
            </h3>
            <ul>
              {archive.map((project, i) => {
                const link = externalLinks(project)[0];
                return (
                  <li key={project.id} className="archive__row" data-reveal style={cssVars({ "--reveal-delay": i })}>
                    <span className="mono archive__cat">{project.category}</span>
                    <button type="button" className="archive__name" onClick={() => setOpen(project)} aria-haspopup="dialog">
                      {project.name}
                    </button>
                    <span className="archive__stack">{project.technologies.join(" · ")}</span>
                    {link && (
                      <a className="archive__link" href={link.url} target="_blank" rel="noopener noreferrer" aria-label={`${link.label} for ${project.name} (opens in a new tab)`}>
                        <FiArrowUpRight aria-hidden="true" />
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>

      <ProjectDialog project={open} onClose={close} />
    </section>
  );
}
