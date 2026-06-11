import SectionHeading from './SectionHeading';

export default function Achievements({ items }) {
  return (
    <section id="achievements" className="section-shell">
      <SectionHeading
        eyebrow="Achievements"
        title="Academic, leadership, and peer-recognized milestones."
        description="These achievements show consistency in both technical and extracurricular settings."
      />

      <div className="achievement-grid">
        {items.map((item) => (
          <article key={item} className="achievement-card">
            <ul className="achievement-list">
              <li>{item}</li>
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
