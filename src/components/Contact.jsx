import SectionHeading from './SectionHeading';

export default function Contact({ contact }) {
  return (
    <section id="contact" className="section-shell">
      <SectionHeading
        eyebrow="Contact"
        title="Open to AI, full-stack, ML, and data-focused opportunities."
        description="Reach out if you're hiring for internship or entry-level roles where research awareness and hands-on delivery both matter."
      />

      <div className="contact-grid">
        <div className="contact-card">
          <h3 className="contact-title">Let&apos;s build something useful.</h3>
          <p className="contact-copy">
            I’m available for internships, project collaborations, and opportunities that combine
            AI with product development.
          </p>
          <div className="cta-row">
            <a className="cta-button" href={`mailto:${contact.email}`}>
              Email Me
            </a>
            <a className="secondary-button" href={`tel:${contact.phone.replace(/\s+/g, '')}`}>
              Call Me
            </a>
          </div>
        </div>

        <div className="contact-stack">
          <a className="contact-link" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
          <a className="contact-link" href={`tel:${contact.phone.replace(/\s+/g, '')}`}>
            {contact.phone}
          </a>
          <div className="contact-links">
            <a className="contact-chip" href={contact.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a className="contact-chip" href={contact.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
