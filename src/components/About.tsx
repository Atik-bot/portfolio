import { cssVars } from "../lib/cssVars";
import portfolio from "../data/portfolio";
import SectionHead from "./SectionHead";
import "./About.css";

// Drawn from the closing line of the About text in portfolio.json.
const principles = [
  { title: "Clean, scalable code", body: "Structure that the next person (often me) can change safely." },
  { title: "Careful evaluation", body: "Baselines, metrics and honest comparisons before claims." },
  { title: "Works outside the demo", body: "Auth, roles, edge cases and deployment are part of the job." },
];

export default function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container">
        <SectionHead
          index="01"
          label="About"
          id="about-title"
          title={
            <>
              Two sides of one craft: <span className="serif">shipping software</span> and{" "}
              <span className="serif">researching the models</span> inside it.
            </>
          }
        />

        <div className="about__grid">
          <div className="about__text">
            {portfolio.about.slice(0, 2).map((paragraph, i) => (
              <p key={i} data-reveal style={cssVars({ "--reveal-delay": i })}>
                {paragraph}
              </p>
            ))}
          </div>

          <aside className="about__principles" aria-labelledby="principles-title">
            <h3 id="principles-title" className="mono" data-reveal>
              How I work
            </h3>
            <ol>
              {principles.map((item, i) => (
                <li key={item.title} data-reveal style={cssVars({ "--reveal-delay": i + 1 })}>
                  <span className="about__num mono">0{i + 1}</span>
                  <div>
                    <p className="about__principle">{item.title}</p>
                    <p className="about__principle-body">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </div>
    </section>
  );
}
