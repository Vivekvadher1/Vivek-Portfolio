type ExperienceEntry = {
  role: string;
  company: string;
  duration: string;
  location: string;
  description: string;
  achievements: string[];
  technologies: string[];
};

const experiences: ExperienceEntry[] = [
  {
    role: "Trainee Developer",
    company: "Auranics Solution",
    duration: "July 2022 — May 2023",
    location: "India",
    description:
      "Completed practical training in MERN stack development, gaining hands-on experience in building web applications, integrating REST APIs, and strengthening full-stack development fundamentals.",
    achievements: [
      "Worked on MERN stack tasks and real-world development assignments.",
      "Developed and integrated RESTful APIs using Express.js.",
      "Built frontend features with React and connected them with backend services.",
      "Strengthened knowledge of React, Express.js, MongoDB, and application architecture.",
    ],
    technologies: [
      "React",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
    ],
  },
  {
    role: "Freelancer",
    company: "Self-Learning",
    duration: "July 2024 — May 2025",
    location: "India",
    description:
      "Focused on full-stack development while expanding knowledge of TypeScript, large language models, and artificial intelligence concepts.",
    achievements: [
      "Developed an AI Interview Platform.",
      "Built frontend features with React and TypeScript, connected to backend services.",
      "Strengthened knowledge of React, Express.js, MongoDB, and application architecture.",
    ],
    technologies: [
      "React",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "TypeScript",
      "JWT",
      "LLM",
      "Prompt Engineering",
    ],
  },

  {
    role: "Digital Marketing Intern",
    company: "Lyzo AI",
    duration: "2026 — Present",
    location: "India",
    description:
      "Working on B2B digital marketing and lead generation for Lyzo AI, an AI-native IDE designed to help developers and engineering teams streamline software development through codebase intelligence, project memory, AI-powered debugging, code reviews, testing, and DevOps workflows.",
    achievements: [
      "Conduct LinkedIn-based B2B lead generation to identify potential customers, developers, startup founders, and technology professionals.",
      "Research and qualify prospects based on industry, professional background, and product relevance.",
      "Explore product features, value propositions, and competitive positioning in the AI development tools market.",
      "Contribute to LinkedIn outreach strategies and professional communication to generate potential business opportunities.",
      "Develop practical knowledge of B2B marketing, prospect research, customer targeting, and AI product positioning.",
    ],
    technologies: [
      "B2B Marketing",
      "Digital Marketing",
      "LinkedIn Lead Generation",
      "LinkedIn Prospecting",
      "Lead Qualification",
      "Market Research",
      "B2B Outreach",
      "AI Product Marketing",
      "Product Positioning",
      "Professional Communication",
    ],
  },
];

export default function Experience() {
  return (
    <section
      className="experience-section"
      id="experience"
      aria-labelledby="experience-heading"
    >
      <div className="experience-container">
        <div className="experience-heading">
          <div>
            <span className="experience-eyebrow">THE JOURNEY SO FAR</span>

            <h2 id="experience-heading">
              Experience &
              <br />
              <span>evolution.</span>
            </h2>
          </div>

          <p>
            Every experience has been an opportunity to learn, experiment, and
            grow as an engineer. Here is a look at the journey behind the work.
          </p>
        </div>

        <div className="experience-timeline">
          {experiences.map((experience, index) => (
            <article
              className="experience-card"
              key={`${experience.company}-${experience.role}`}
            >
              <div className="experience-timeline-marker">
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>

              <div className="experience-card-content">
                <div className="experience-card-topline">
                  <span>{experience.company}</span>
                  <span>{experience.location}</span>
                </div>

                <div className="experience-card-heading">
                  <h3>{experience.role}</h3>
                  <span className="experience-duration">
                    {experience.duration}
                  </span>
                </div>

                <p className="experience-description">
                  {experience.description}
                </p>

                <div className="experience-achievements">
                  <span className="experience-label">KEY CONTRIBUTIONS</span>

                  <ul>
                    {experience.achievements.map((achievement) => (
                      <li key={achievement}>{achievement}</li>
                    ))}
                  </ul>
                </div>

                <div className="experience-technologies">
                  {experience.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="experience-footer">
          <span>CONTINUOUSLY LEARNING.</span>
          <span>ALWAYS BUILDING.</span>
        </div>
      </div>
    </section>
  );
}
