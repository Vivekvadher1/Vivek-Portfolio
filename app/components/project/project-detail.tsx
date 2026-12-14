import Link from "next/link";
import type { Project } from "@/app/data/project";
import { TechMarquee } from "../motion/tech-marquee";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m5 12 4 4L19 6" />
    </svg>
  );
}

function DetailBlock({
  title,
  children,
  className = "",
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <article className={`project-detail-block ${className}`}>
      <span className="project-detail-block-marker" />
      <h2>{title}</h2>
      {children}
    </article>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="project-detail-list">
      {items.map((item) => (
        <li key={item}>
          <span className="project-detail-check">
            <CheckIcon />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ProjectDetail({ project }: { project: Project }) {
  return (
    <main className="project-detail-page">
      <div className="project-detail-container">
        <Link href="/#projects" className="project-back-link">
          <span aria-hidden="true">←</span>
          Back to Projects
        </Link>

        <header className="project-detail-hero">
          <div className="project-detail-hero-grid" aria-hidden="true" />

          <div className="project-detail-hero-content">
            <span className="project-detail-eyebrow">{project.category}</span>

            <h1>{project.title}</h1>

            <p>{project.description}</p>

            <span className="project-detail-hero-index">
              PROJECT / {project.slug.toUpperCase()}
            </span>
          </div>

          <div className="project-detail-orbit" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        </header>

        <div className="project-detail-grid">
          <DetailBlock title="Project Overview" className="overview-block">
            <p className="project-detail-overview">{project.overview}</p>
          </DetailBlock>

          <DetailBlock title="Technology Stack" className="tech-block">
            <div className="project-detail-tech-stack">
              {project.techStack.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </DetailBlock>

          <DetailBlock title="Key Features" className="features-block">
            <BulletList items={project.features} />
          </DetailBlock>

          <DetailBlock title="Challenges" className="challenges-block">
            <BulletList items={project.challenges} />
          </DetailBlock>

          <DetailBlock title="Key Learnings" className="learnings-block">
            <BulletList items={project.learnings} />
          </DetailBlock>
        </div>

        <TechMarquee items={project.techStack} />

        <footer className="project-detail-footer">
          <div>
            <span className="project-detail-eyebrow">Explore the code</span>
            <h2>Interested in how it works?</h2>
          </div>

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="project-detail-github"
          >
            <span>GitHub Repository</span>
            <ArrowIcon />
          </a>
        </footer>
      </div>
    </main>
  );
}