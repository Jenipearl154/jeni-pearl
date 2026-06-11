import SectionHeading from './SectionHeading';

export default function Education({ items }) {
  return (
    <section id="education" className="section-shell">
      <SectionHeading
        eyebrow="Education"
        title="Strong academic foundation in AI and Data Science."
        description="My coursework and academic performance support the practical projects and research work I build outside the classroom."
      />

      <div className="timeline">
        {items.map((item) => (
          <article key={item.school} className="timeline-card">
            <div className="timeline-meta">
              <p className="timeline-school">{item.school}</p>
              <p className="timeline-degree">{item.score}</p>
            </div>
            <p className="timeline-text">{item.degree}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
