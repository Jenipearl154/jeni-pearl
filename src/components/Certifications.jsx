import SectionHeading from './SectionHeading';

export default function Certifications({ items }) {
  return (
    <section id="certifications" className="section-shell">
      <SectionHeading
        eyebrow="Certifications"
        title="Continuous learning across cloud, analytics, IoT, and developer tooling."
        description="These certifications reinforce my interest in practical engineering and career-ready technical breadth."
      />

      <div className="cert-grid">
        {items.map((item) => (
          <article key={item} className="cert-card">
            <ul className="cert-list">
              <li>{item}</li>
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
