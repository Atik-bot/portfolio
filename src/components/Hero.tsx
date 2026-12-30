
import { FiArrowDown, FiArrowUpRight, FiDownload } from "react-icons/fi";
import portfolio from "../data/portfolio";
import { cssVars } from "../lib/cssVars";
import { useLocalTime } from "../hooks/useLocalTime";
import "./Hero.css";

// Nodes of the hero graph: positions are percentages of the panel. Labels are core
// technologies from the CV; the hub sits behind the portrait.
const nodes = [
  { label: "React", x: 4, y: 16 },
  { label: "PyTorch", x: 96, y: 10 },
  { label: "C# / .NET", x: 2, y: 50 },
  { label: "FastAPI", x: 98, y: 42 },
  { label: "SQL", x: 6, y: 84 },
  { label: "LLMs", x: 95, y: 78 },
];
const hub = { x: 50, y: 52 };

const stagger = (i: number) => cssVars({ "--i": i });

export default function Hero() {
  const dhakaTime = useLocalTime("Asia/Dhaka");

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__grid container">
        <div className="hero__copy">
          <p className="hero__eyebrow mono hero-in" style={stagger(0)}>
            <span className="hero__status" aria-hidden="true" />
            {portfolio.role} · {portfolio.company}
          </p>

          <h1 id="hero-title" className="hero__title">
            <span className="hero__line hero-in" style={stagger(1)}>Atik Shahrier</span>{" "}
            <span className="hero__line hero-in" style={stagger(2)}>
              Rakir<span className="accent">.</span>
            </span>
          </h1>

          <p className="hero__lead hero-in" style={stagger(3)}>
            I build full-stack platforms and deep-learning systems, and I care most about software
            that <em className="serif">holds up outside the demo.</em>
          </p>

          <div className="hero__actions hero-in" style={stagger(4)}>
            <a className="btn btn--primary" href="#work">
              View projects <FiArrowDown className="btn__down" aria-hidden="true" />
            </a>
            <a className="btn btn--ghost" href="#contact">
              Contact me <FiArrowUpRight className="btn__arrow" aria-hidden="true" />
            </a>
            <a className="hero__resume link" href={portfolio.resume} download>
              <FiDownload aria-hidden="true" /> Résumé <span className="hero__resume-meta">PDF</span>
            </a>
          </div>
        </div>

        <figure className="hero__figure hero-in" style={stagger(2)}>
          <div className="hero__panel" aria-hidden="true">
            <svg className="hero__edges" viewBox="0 0 100 100" preserveAspectRatio="none">
              {nodes.map((node, i) => (
                <line
                  key={node.label}
                  x1={hub.x}
                  y1={hub.y}
                  x2={node.x}
                  y2={node.y}
                  pathLength={1}
                  style={stagger(i)}
                  vectorEffect="non-scaling-stroke"
                />
              ))}
              <line x1={4} y1={16} x2={2} y2={50} pathLength={1} style={stagger(6)} vectorEffect="non-scaling-stroke" />
              <line x1={96} y1={10} x2={98} y2={42} pathLength={1} style={stagger(7)} vectorEffect="non-scaling-stroke" />
            </svg>
            {nodes.map((node, i) => (
              <span
                key={node.label}
                className="hero__node mono"
                style={{ left: `${node.x}%`, top: `${node.y}%`, ...stagger(i) }}
              >
                {node.label}
              </span>
            ))}
          </div>
          <img
            className="hero__portrait"
            src="/images/atik-portrait-transparent.webp"
            alt="Portrait of Atik Shahrier Rakir in a dark suit"
            width={708}
            height={1177}
            // Lowercase HTML attribute: React 18 does not forward the camelCase prop.
            {...{ fetchpriority: "high" }}
            decoding="async"
          />
          <figcaption className="hero__caption mono">
            <span>Fig. 01</span>
            <span>
              Dhaka, BD · <time>{dhakaTime}</time> GMT+6
            </span>
          </figcaption>
        </figure>

        <dl className="hero__facts hero-in" style={stagger(5)}>
          <div>
            <dt className="mono">Currently</dt>
            <dd>
              {portfolio.role}, {portfolio.company.replace(" Limited", "")}
            </dd>
          </div>
          <div>
            <dt className="mono">Focus</dt>
            <dd>Full-stack web · Deep learning</dd>
          </div>
          <div>
            <dt className="mono">Education</dt>
            <dd>BSc CSE, AIUB · 2022–2026</dd>
          </div>
          <div>
            <dt className="mono">Research</dt>
            <dd>Graph &amp; sequence models</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
