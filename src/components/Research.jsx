import SectionHeading from './SectionHeading';

export default function Research({ publication }) {
  return (
    <section id="research" className="section-shell">
      <SectionHeading
        eyebrow="Research Publication"
        title="IEEE publication focused on patient health dynamics and digital twins."
        description="My research work connects AI simulation with learning-driven health modeling, which aligns closely with my core technical interests."
      />

      <article className="research-card">
        <span className="research-pill">{publication.badge}</span>
        <h3 className="research-title">{publication.title}</h3>
        <p className="card-copy">Published in {publication.venue}</p>
        <p className="section-note">
          This publication strengthens my profile as an AI-focused candidate who can work across
          research, implementation, and communication.
        </p>
        <a className="contact-chip" href={publication.url} target="_blank" rel="noreferrer">
          View Publication
        </a>
      </article>
    </section>
  );
}
