import portfolio from "../data/portfolio";
import { cssVars } from "../lib/cssVars";
import SectionHead from "./SectionHead";
import "./Education.css";

const logos: Record<string, { src: string; width: number; height: number }> = {
  "American International University-Bangladesh (AIUB)": { src: "/images/education/aiub.png", width: 225, height: 225 },
  "Dhaka City College": { src: "/images/education/dhaka-city-college.png", width: 225, height: 225 },
  "Nabinagar Govt. Pilot High School": { src: "/images/education/nabinagar-govt-pilot.jpg", width: 266, height: 215 },
};

export default function Education() {
  return (
    <section className="section education" id="education" aria-labelledby="education-title">
      <div className="container education__grid">
        <SectionHead index="06" label="Education" id="education-title" title="Education & certification." />

        <div>
          <ol className="edu-list">
            {portfolio.education.map((item, i) => {
              const logo = logos[item.school];
              return (
                <li key={item.degree} className="edu-item" data-reveal style={cssVars({ "--reveal-delay": i })}>
                  <div className="edu-item__logo">
                    {logo && (
                      <img
                        src={logo.src}
                        alt=""
                        width={logo.width}
                        height={logo.height}
                        loading="lazy"
                        decoding="async"
                        onError={(event) => {
                          event.currentTarget.hidden = true;
                        }}
                      />
                    )}
                  </div>
                  <div className="edu-item__text">
                    <h3>{item.degree}</h3>
                    <p>
                      {item.school} · {item.detail}
                    </p>
                  </div>
                  <p className="edu-item__years mono">{item.years}</p>
                </li>
              );
            })}
          </ol>

          <div className="cert" data-reveal>
            <p className="mono cert__label">Certification</p>
            <p className="cert__name">{portfolio.certification}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
