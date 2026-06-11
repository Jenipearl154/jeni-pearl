export default function Hero({ stats, onDownloadResume }) {
  return (
    <section id="home" className="section-shell hero">
      <div className="hero-grid">
        <div className="hero-copy">
          <span className="hero-kicker">AI & Data Science Student | Full Stack Developer | AI Researcher</span>
          <h1 className="hero-title">Hi, I&apos;m Jeni Pearl R</h1>
          <p className="hero-subtitle">
            Final Year B.Tech AI &amp; DS student with a CGPA of 9.03.
          </p>
          <p className="hero-description">
            Passionate about Artificial Intelligence, Generative AI, Machine Learning, Data Analytics,
            and Full Stack Development.
          </p>
          <div className="cta-row">
            <a className="cta-button" href="#projects">
              View Projects
            </a>
            <button className="secondary-button" type="button" onClick={onDownloadResume}>
              Download Resume
            </button>
          </div>
        </div>

        <aside className="hero-panel" aria-label="Profile summary">
          <div className="profile-card">
            <div className="profile-heading">
              <p className="profile-name">Profile Snapshot</p>
              <span className="profile-tag">Research + Product</span>
            </div>
            <ul className="profile-list">
              <li>
                <span>Focus</span>
                <strong>AI, ML, GenAI, Data Systems</strong>
              </li>
              <li>
                <span>Strength</span>
                <strong>Research-minded builder</strong>
              </li>
              <li>
                <span>Goal</span>
                <strong>AI Engineer / ML Engineer / Full Stack Developer</strong>
              </li>
            </ul>
          </div>

          <div className="hero-stats">
            {stats.map((stat) => (
              <div key={stat.label} className="stat-card">
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
