import { FiArrowUpRight } from "react-icons/fi";
import portfolio, { type Experience as ExperienceItem } from "../data/portfolio";
import { cssVars } from "../lib/cssVars";
import SectionHead from "./SectionHead";
import "./Experience.css";

const monthYear = new Intl.DateTimeFormat("en-GB", { month: "short", year: "numeric" });

/** ISO dates ("2026-08-01") are formatted; free-text periods ("2025 — 2026") are shown as written. */
const period = (item: ExperienceItem) => {
  const start = /^\d{4}-\d{2}-\d{2}$/.test(item.startDate)
    ? monthYear.format(new Date(`${item.startDate}T00:00:00`))
    : item.startDate;
  if (item.current) return `${start} — Present`;
  return item.endDate ? `${start} — ${item.endDate}` : start;
};

export default function Experience() {
  return (
    <section className="section experience" id="experience" aria-labelledby="experience-title">
      <div className="container">
        <SectionHead
          index="05"
          label="Experience"
          id="experience-title"
          title={
            <>
              Where I've been <span className="serif">building</span>.
            </>
          }
        />

        <ol className="timeline">
          {portfolio.experience.map((item, i) => (
            <li
              key={item.position}
              className={`timeline__item${item.current ? " is-current" : ""}`}
              data-reveal
              style={cssVars({ "--reveal-delay": i })}
            >
              <p className="timeline__period mono">
                {item.current && <span className="timeline__now">Now</span>}
                {period(item)}
              </p>
              <div className="timeline__body">
                <h3 className="timeline__role">{item.position}</h3>
                <p className="timeline__org">{item.company || "Independent project"}</p>
                <p className="timeline__desc">{item.description}</p>
                {item.responsibilities.length > 0 && (
                  <ul className="timeline__list">
                    {item.responsibilities.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                )}
                {item.technologies.length > 0 && (
                  <ul className="chips timeline__tech" aria-label="Technologies">
                    {item.technologies.map((t) => (
                      <li key={t} className="chip">
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
                {item.website && (
                  <a className="timeline__link link" href={item.website} target="_blank" rel="noopener noreferrer">
                    Visit the live site <FiArrowUpRight aria-hidden="true" />
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
