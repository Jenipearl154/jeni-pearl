import SectionHeading from './SectionHeading';

export default function Internships({ items }) {
  return (
    <section id="internships" className="section-shell">
      <SectionHeading
        eyebrow="Internships"
        title="Exposure across AI, software, and data-focused environments."
        description="The internships below helped me sharpen my collaboration style, implementation habits, and problem-solving pace."
      />

      <div className="internship-grid">
        {items.map((item) => (
          <article key={item.company} className="internship-card">
            <p className="card-eyebrow">{item.period}</p>
            <h3 className="internship-name">{item.company}</h3>
            <p className="internship-copy">{item.focus}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
