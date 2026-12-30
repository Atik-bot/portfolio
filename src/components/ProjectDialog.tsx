import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { FiArrowLeft, FiArrowRight, FiX } from "react-icons/fi";
import type { Project } from "../data/portfolio";
import { externalLinks, linkIcon } from "../lib/projectLinks";
import { ProjectImageFrame, StackDiagram } from "./ProjectMedia";

interface Props {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectDialog({ project, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (project) {
      setSlide(0);
      if (!dialog.open) dialog.showModal();
      document.documentElement.classList.add("has-dialog");
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  const handleClose = () => {
    document.documentElement.classList.remove("has-dialog");
    onClose();
  };

  // Clicks on the backdrop land on the <dialog> element itself.
  const onBackdrop = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) dialogRef.current?.close();
  };

  const images = project?.hasValidScreenshot ? project.images : [];
  const count = images.length;
  const go = (delta: number) => setSlide((value) => (value + delta + count) % count);

  const onGalleryKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (count < 2) return;
    if (event.key === "ArrowRight") go(1);
    if (event.key === "ArrowLeft") go(-1);
  };

  // In-page links (e.g. "Read research") close the dialog before scrolling.
  const followInPage = (event: MouseEvent<HTMLAnchorElement>, hash: string) => {
    event.preventDefault();
    dialogRef.current?.close();
    document.querySelector(hash)?.scrollIntoView();
    history.pushState(null, "", hash);
  };

  return (
    <dialog
      ref={dialogRef}
      className="dialog"
      aria-labelledby="dialog-title"
      onClose={handleClose}
      onClick={onBackdrop}
    >
      {project && (
        <div className="dialog__inner">
          <header className="dialog__head">
            <p className="mono dialog__meta">
              <span className="accent">{project.category}</span>
              {project.year && <span>{project.year}</span>}
            </p>
            <h2 id="dialog-title">{project.name}</h2>
            <button type="button" className="dialog__close" onClick={() => dialogRef.current?.close()} aria-label="Close case study">
              <FiX aria-hidden="true" />
            </button>
          </header>

          {count > 0 ? (
            <div
              className="gallery"
              role="group"
              aria-roledescription="carousel"
              aria-label={`${project.name} screenshots`}
              onKeyDown={onGalleryKey}
            >
              <div className="gallery__stage" aria-live="polite">
                <ProjectImageFrame key={images[slide].src} image={images[slide]} sizes="(min-width: 1000px) 900px, 100vw" fit="natural" priority />
              </div>
              <div className="gallery__bar">
                <p className="mono gallery__caption">
                  <span className="accent">
                    {slide + 1}/{count}
                  </span>{" "}
                  {images[slide].alt}
                </p>
                {count > 1 && (
                  <div className="gallery__nav">
                    <button type="button" onClick={() => go(-1)} aria-label="Previous screenshot">
                      <FiArrowLeft aria-hidden="true" />
                    </button>
                    <button type="button" onClick={() => go(1)} aria-label="Next screenshot">
                      <FiArrowRight aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
              {count > 1 && (
                <ul className="gallery__thumbs" aria-label="Choose a screenshot">
                  {images.map((image, i) => (
                    <li key={image.src}>
                      <button type="button" onClick={() => setSlide(i)} aria-current={i === slide ? "true" : undefined} aria-label={`Show screenshot ${i + 1}: ${image.alt}`}>
                        <img src={image.src} alt="" width={image.width} height={image.height} loading="lazy" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : (
            <StackDiagram project={project} />
          )}

          <div className="dialog__body">
            <section aria-labelledby="dialog-overview">
              <h3 id="dialog-overview" className="mono">Overview</h3>
              <p className="dialog__lead">{project.description}</p>
            </section>

            <section aria-labelledby="dialog-built">
              <h3 id="dialog-built" className="mono">What I built</h3>
              <ul className="dialog__list">
                {project.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="dialog-stack">
              <h3 id="dialog-stack" className="mono">Stack</h3>
              <ul className="chips">
                {project.technologies.map((tech) => (
                  <li key={tech} className="chip">
                    {tech}
                  </li>
                ))}
              </ul>
            </section>

            <div className="dialog__actions">
              {externalLinks(project).map((link, i) => (
                <a key={link.url} className={`btn ${i === 0 ? "btn--primary" : "btn--ghost"}`} href={link.url} target="_blank" rel="noopener noreferrer">
                  {linkIcon(link.url)} {link.label}
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              ))}
              {project.links
                .filter((link) => link.url.startsWith("#"))
                .map((link) => (
                  <a key={link.url} className="btn btn--ghost" href={link.url} onClick={(event) => followInPage(event, link.url)}>
                    {link.label}
                  </a>
                ))}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
