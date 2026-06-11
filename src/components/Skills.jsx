import SectionHeading from './SectionHeading';

export default function Skills({ groups }) {
  return (
    <section id="skills" className="section-shell">
      <SectionHeading
        eyebrow="Skills"
        title="A practical mix of development, data, and collaboration skills."
        description="The stack below reflects the tools I use to move from problem framing to implementation and delivery."
      />

      <div className="skills-grid">
        {groups.map((group) => (
          <article key={group.title} className="skill-group">
            <h3 className="skill-title">{group.title}</h3>
            <div className="tag-list">
              {group.items.map((item) => (
                <span key={item} className="tag">
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
