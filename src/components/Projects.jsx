import SectionHeading from './SectionHeading';

export default function Projects({ projects }) {
  return (
    <section id="projects" className="section-shell">
      <SectionHeading
        eyebrow="Projects"
        title="AI, analytics, and product work with real-world relevance."
        description="These projects show how I use data and development together to create systems that communicate clearly and solve focused problems."
      />

      <div className="project-grid">
        {projects.map((project) => (
          <article key={project.name} className="project-card">
            <h3 className="project-name">{project.name}</h3>
            <p className="project-copy">{project.summary}</p>
            <ul className="project-bullets">
              {project.tags.slice(0, 3).map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            {project.url ? (
              <a className="inline-link" href={project.url} target="_blank" rel="noreferrer">
                View Live Project
              </a>
            ) : null}
            <div className="project-tags">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
