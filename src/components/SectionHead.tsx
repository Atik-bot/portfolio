import { cssVars } from "../lib/cssVars";
import type { ReactNode } from "react";

interface Props {
  index: string;
  label: string;
  id: string;
  title: ReactNode;
  intro?: ReactNode;
}

/** Numbered section heading: "01 — About" label, a large title, and an optional intro. */
export default function SectionHead({ index, label, id, title, intro }: Props) {
  return (
    <header className={`section-head${intro ? " section-head--split" : ""}`}>
      <p className="section-head__label mono" data-reveal>
        <span>{index}</span>
        <span>{label}</span>
      </p>
      <h2 id={id} className="section-head__title" data-reveal style={cssVars({ "--reveal-delay": 1 })}>
        {title}
      </h2>
      {intro && (
        <p className="section-head__intro" data-reveal style={cssVars({ "--reveal-delay": 2 })}>
          {intro}
        </p>
      )}
    </header>
  );
}
