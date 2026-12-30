import { FiGithub } from "react-icons/fi";
import portfolio from "../data/portfolio";
import { cssVars } from "../lib/cssVars";
import SectionHead from "./SectionHead";
import "./Research.css";

const sourceFor = (projectId: string) =>
  portfolio.projects.find((p) => p.id === projectId)?.links.find((l) => l.url.includes("github.com"));

export default function Research() {
  return (
    <section className="section research" id="research" aria-labelledby="research-title">
      <div className="container">
        <SectionHead
          index="04"
          label="Research"
          id="research-title"
          title={
            <>
              Models that learn from <span className="serif">relationships</span> and <span className="serif">time</span>.
            </>
          }
          intro="Two deep-learning projects: forecasting stock prices from correlated markets, and predicting AR gesture intent before the gesture ends."
        />

        <div className="research__list">
          {portfolio.research.map((paper, i) => {
            const source = sourceFor(paper.projectId);
            return (
              <article key={paper.id} className="paper" aria-labelledby={`${paper.id}-title`}>
                <header className="paper__head" data-reveal>
                  <p className="mono paper__meta">
                    <span className="accent">R{i + 1}</span>
                    <span>{paper.year}</span>
                  </p>
                  <h3 id={`${paper.id}-title`} className="paper__title">
                    {paper.title}
                  </h3>
                  <p className="paper__abstract">{paper.abstract}</p>
                </header>

                <dl className="paper__metrics" data-reveal style={cssVars({ "--reveal-delay": 1 })}>
                  {paper.metrics.map((metric) => (
                    <div key={metric.label}>
                      <dt className="paper__label">{metric.label}</dt>
                      <dd className="paper__value">{metric.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="paper__details" data-reveal style={cssVars({ "--reveal-delay": 2 })}>
                  {paper.details.map((detail) => (
                    <section key={detail.title}>
                      <h4 className="mono">{detail.title}</h4>
                      <p>{detail.body}</p>
                    </section>
                  ))}
                </div>

                <footer className="paper__foot">
                  <ul className="chips" aria-label="Topics">
                    {paper.tags.map((tag) => (
                      <li key={tag} className="chip">
                        {tag}
                      </li>
                    ))}
                  </ul>
                  {source && (
                    <a className="btn btn--ghost" href={source.url} target="_blank" rel="noopener noreferrer">
                      <FiGithub aria-hidden="true" /> Source code
                      <span className="visually-hidden"> (opens in a new tab)</span>
                    </a>
                  )}
                </footer>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
