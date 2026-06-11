import SectionHeading from './SectionHeading';

export default function About({ highlights }) {
  return (
    <section id="about" className="section-shell">
      <SectionHeading
        eyebrow="About Me"
        title="Research-driven, product-focused, and built for modern AI work."
        description="I combine AI, web development, and data analysis skills to build useful systems that are both technically solid and easy to use."
      />

      <div className="about-grid">
        <div className="about-copy content-card">
          <ul className="about-list">
            {highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </div>

        <aside className="about-panel">
          <div className="highlight-grid">
            <div className="highlight-card">
              <strong>Primary Domain</strong>
              <p>Artificial Intelligence and Data Science</p>
            </div>
            <div className="highlight-card">
              <strong>Builder Mindset</strong>
              <p>Full-stack interfaces with practical deployment habits</p>
            </div>
            <div className="highlight-card">
              <strong>Research Interest</strong>
              <p>Digital Twins, ML simulation, and learning-driven systems</p>
            </div>
            <div className="highlight-card">
              <strong>Career Direction</strong>
              <p>AI Engineer, Data Analyst, ML Engineer, Full Stack Developer</p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
