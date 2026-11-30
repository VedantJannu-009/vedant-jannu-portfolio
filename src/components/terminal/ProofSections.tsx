import { PROJECTS, RESUME_PATH, SERVICES, SITE, STATS } from "@/data/portfolio";
import { CliContactForm } from "./CliContactForm";
import { GitLogTimeline } from "./GitLogTimeline";
import { ProjectExplorer } from "./ProjectExplorer";
import { Reveal } from "./PolishLayer";
import { SkillsDependencyTree } from "./SkillsDependencyTree";

export function ProofSections() {
  return (
    <div className="proof">
      <section className="proof-section proof-section--about" id="about">
        <Reveal>
          <div className="proof-section__head">
            <p className="proof-section__label">CMD / ABOUT</p>
            <h2>Built where product meets systems.</h2>
          </div>
        </Reveal>
        <Reveal delay={0.06}>
          <div className="proof-section__body proof-section__body--split">
            <p className="proof-lede">{SITE.intro}</p>
            <div className="proof-note">
              <strong>Approach</strong>
              <p>
                Clean architecture, careful performance, and interfaces that feel deliberate rather than decorated.
              </p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="stat-row" aria-label="Portfolio summary">
            {STATS.map((stat) => (
              <div className="stat-block" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="proof-section proof-section--stack" id="stack">
        <Reveal>
          <div className="proof-section__head">
            <p className="proof-section__label">CMD / STACK</p>
            <h2>The tools behind the work.</h2>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <SkillsDependencyTree />
        </Reveal>
      </section>

      <section className="proof-section proof-section--work" id="work">
        <Reveal>
          <div className="proof-section__head">
            <p className="proof-section__label">CMD / WORK</p>
            <h2>Four projects, four different problems.</h2>
            <p className="proof-section__intro">
              Filter by technology to see which packages actually used it. Open a card to read its README.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <ProjectExplorer projects={PROJECTS} />
        </Reveal>
      </section>

      <section className="proof-section proof-section--path" id="path">
        <Reveal>
          <div className="proof-section__head">
            <p className="proof-section__label">CMD / PATH</p>
            <h2>Experience and education.</h2>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <GitLogTimeline />
        </Reveal>
      </section>

      <section className="proof-section proof-section--services" id="services">
        <Reveal>
          <div className="proof-section__head">
            <p className="proof-section__label">CMD / SERVICES</p>
            <h2>Where I can contribute.</h2>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="service-grid">
            {SERVICES.map((service) => (
              <article className="service-card" key={service.name}>
                <h3>{service.name}</h3>
                <p>{service.detail}</p>
                <ul>
                  {service.capabilities.map((capability) => (
                    <li key={capability}>{capability}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="proof-section proof-section--contact" id="contact">
        <Reveal>
          <div className="proof-section__head">
            <p className="proof-section__label">CMD / CONTACT</p>
            <h2>Open a direct line.</h2>
            <p className="proof-section__intro">{SITE.availability}.</p>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="contact-layout">
            <CliContactForm />
            <div className="contact-panel">
              <p className="contact-panel__label">Direct channels</p>
              <a className="contact-panel__email" href={`mailto:${SITE.email}`}>
                {SITE.email}
              </a>
              <div className="contact-panel__links">
                <a href={SITE.github} target="_blank" rel="noreferrer">
                  GitHub ↗
                </a>
                <a href={SITE.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn ↗
                </a>
                <a href={RESUME_PATH} target="_blank" rel="noopener noreferrer">
                  RESUME PDF ↗
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
