const skillGroups = [
  {
    number: "01",
    title: "Frontend Development",
    description:
      "Building responsive, modern user interfaces with reusable components, clean architecture, and excellent user experience.",
    technologies: [
      "React.js",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "BootStrap",
      "Next.js",
    ],
    symbol: "◈",
    accent: "lilac",
  },
  {
    number: "02",
    title: "Backend Development",
    description:
      "Developing secure server-side applications, REST APIs, authentication and scalable business logic.",
    technologies: ["Node.js", "Express.js"],
    symbol: "⌘",
    accent: "orange",
  },
  {
    number: "03",
    title: "Database",
    description:
      "Designing efficient database models, managing application data, and building scalable persistence layers.",
    technologies: ["MongoDB", "Mongoose"],
    symbol: "◉",
    accent: "orange",
  },
  {
    number: "04",
    title: "Tools & APIs",
    description:
      "Using modern development practices and tools to build maintainable, scalable, production-ready applications.",
    technologies: [
      "REST APIs",
      "JWT",
      "React Hooks",
      "Context API",
      "Async Programming",
    ],
    symbol: "⌬",
    accent: "lilac",
  },
  {
    number: "05",
    title: "Professional Skills",
    description:
      "Adapting to new challenges, collaborating with others, and continuously learning to grow as a developer and professional.",
    technologies: [
      "Quick Learning",
      "Team Collaboration",
      "Problem Solving",
      "Adaptability",
      "Communication",
      "Time Management",
    ],
    symbol: "✳",
    accent: "blend",
  },
];

export default function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">
        {/* Section heading */}
        <div className="skills-header">
          <span className="skills-eyebrow">
            <span className="skills-eyebrow-line" />
            02 / MY TOOLKIT
          </span>

          <div className="skills-heading-wrapper">
            <h2 className="skills-heading">
              Technologies
              <span className="skills-heading-accent"> I build with.</span>
            </h2>

            <p className="skills-intro">
              From modern frontend interfaces to scalable backend services, I
              work with technologies that help me build fast, maintainable, and
              production-ready applications.
            </p>
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article
              className={`skills-card skills-card--${group.accent}`}
              key={group.number}
            >
              {/* Top tri-color animated accent hairline */}
              <span className="skills-card-beam" aria-hidden="true" />

              <div className="skills-card-top">
                <span className="skills-card-number">/ {group.number}</span>
                <span className="skills-card-symbol">{group.symbol}</span>
              </div>

              <div className="skills-card-body">
                <div className="skills-card-content">
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                </div>

                <div className="skills-card-technologies">
                  {group.technologies.map((technology) => (
                    <span className="skills-tag" key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              <span className="skills-card-decoration" aria-hidden="true">
                {group.number}
              </span>
            </article>
          ))}
        </div>

        {/* Bottom statement */}
        <div className="skills-footer">
          <span className="skills-footer-indicator" />
          <p>Always exploring. Always improving.</p>
          <span className="skills-footer-line" />
        </div>
      </div>
    </section>
  );
}
