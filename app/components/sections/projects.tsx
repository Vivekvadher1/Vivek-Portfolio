import { projects } from "@/app/data/project";
import { TechMarquee } from "../motion/tech-marquee";

export default function Projects() {
  return (
    <section
      className="projects-section"
      id="projects"
      aria-labelledby="projects-heading"
      data-projects-section
    >
      <div className="projects-container">
        <div className="projects-heading">
          <div className="projects-heading-copy">
            <span className="projects-eyebrow">Selected work</span>

            <h2 id="projects-heading">
              Ideas turned into
              <span> experiences.</span>
            </h2>
          </div>

          <p className="projects-intro">
            A selection of projects where I explore ideas, solve problems, and
            build meaningful digital experiences through code.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <article
              className={`project-card ${index === 0 ? "project-card-featured" : ""
                }`}
              key={project.slug}
              data-project-card
            >
              <div className="project-card-visual">
                <div className="project-visual-orbit project-visual-orbit-one" />
                <div className="project-visual-orbit project-visual-orbit-two" />

                <span className="project-visual-index">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="project-visual-title">{project.title}</span>

                <span className="project-visual-category">
                  {project.category}
                </span>
              </div>

              <div className="project-card-content">
                <div className="project-card-heading">
                  <div>
                    <span className="project-card-category">
                      {project.category}
                    </span>

                    <h3>{project.title}</h3>
                  </div>

                  <span className="project-card-number">
                    / {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <p className="project-card-description">
                  {project.description}
                </p>

                <div
                  className="project-tech-stack"
                  aria-label="Technologies used"
                >
                  {project.techStack.map((technology) => (
                    <span className="project-tech-tag" key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                <a
                  className="project-github-link"
                  href={`/projects/${project.slug}`}
                  aria-label={`Explore ${project.title} project details`}
                >
                  <span>Explore project</span>
                  <span className="project-link-icon" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </div>
            </article>
          ))}
        </div>

        <TechMarquee items={[...new Set(projects.flatMap((p) => p.techStack))]} />
      </div>
    </section>
  );
}