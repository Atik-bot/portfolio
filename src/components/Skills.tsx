import { cssVars } from "../lib/cssVars";
import { primaryStack, skillGroups } from "../data/skills";
import SectionHead from "./SectionHead";
import "./Skills.css";

export default function Skills() {
  return (
    <section className="section skills" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <SectionHead
          index="02"
          label="Toolkit"
          id="skills-title"
          title="The stack behind the work."
          intro={
            <>
              My primary stack is enterprise backend: .NET and Java services, Angular front ends, and Kafka and ZeroMQ
              messaging. The full toolkit is below, with primary items marked{" "}
              <span className="skills__key" aria-hidden="true" />
              <span className="visually-hidden">with an orange dot</span>.
            </>
          }
        />

        <div className="primary-stack" data-reveal>
          <h3 className="primary-stack__title mono">
            <span className="primary-stack__dot" aria-hidden="true" />Primary stack
          </h3>
          <ul className="primary-stack__grid">
            {primaryStack.map((skill, i) => (
              <li key={skill.name} className="primary-stack__item" style={cssVars({ "--i": i })}>
                <span className="primary-stack__index mono">{String(i + 1).padStart(2, "0")}</span>
                <span className="primary-stack__name">{skill.name}</span>
                <span className="primary-stack__kind mono">{skill.kind}</span>
              </li>
            ))}
          </ul>
        </div>

        <h3 className="skills__subtitle mono" data-reveal>
          Full toolkit
        </h3>
        <div className="skills__table" role="list">
          {skillGroups.map((group, i) => (
            <div key={group.id} className="skills__row" role="listitem" data-reveal style={cssVars({ "--reveal-delay": i })}>
              <div className="skills__meta">
                <h4>{group.label}</h4>
                <p>{group.summary}</p>
              </div>
              <ul className="skills__items" aria-label={group.label}>
                {group.items.map((item) => (
                  <li key={item.name} className={item.core ? "is-core" : undefined}>
                    {item.name}
                    {item.core && <span className="visually-hidden"> (primary stack)</span>}
                  </li>
                ))}
              </ul>
              <span className="skills__count mono" aria-hidden="true">
                {String(group.items.length).padStart(2, "0")}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
