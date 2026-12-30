import { useState } from "react";
import type { Project, ProjectImage } from "../data/portfolio";

/** Screens narrower than this are shown whole on a padded backdrop instead of cropped and upscaled. */
const SMALL_SOURCE = 700;

interface Props {
  image: ProjectImage;
  sizes: string;
  /** "cover" crops to the frame (cards); "natural" keeps the full image (dialog). */
  fit?: "cover" | "natural";
  priority?: boolean;
  /** Show the whole image instead of cropping (charts, diagrams). */
  whole?: boolean;
}

export function ProjectImageFrame({ image, sizes, fit = "cover", priority = false, whole = false }: Props) {
  const [state, setState] = useState<"loading" | "loaded" | "error">("loading");
  const showWhole = whole || image.width < SMALL_SOURCE;

  return (
    <div className={`media media--${fit}${showWhole ? " media--whole" : ""}`} data-state={state}>
      {state === "error" ? (
        <p className="media__error mono">Image unavailable</p>
      ) : (
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onLoad={() => setState("loaded")}
          onError={() => setState("error")}
        />
      )}
    </div>
  );
}

/** Visual for projects without screenshots: the stack drawn as a chain of graph nodes. */
export function StackDiagram({ project }: { project: Project }) {
  return (
    <div className="media media--diagram" aria-hidden="true">
      <ol className="stack-chain">
        {project.technologies.map((tech) => (
          <li key={tech}>
            <span className="stack-chain__node mono">{tech}</span>
          </li>
        ))}
      </ol>
      <span className="media__note mono">Screenshots coming soon</span>
    </div>
  );
}
