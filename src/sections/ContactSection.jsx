export default function ContactSection() {
  return (
    <section id="contact" className="section">
      <div className="section-header reveal">
        <div className="section-label">Get In Touch</div>
        <h2 className="section-title">Let's Build Something</h2>
        <p className="section-subtitle">
          Open to interesting frontend challenges, full-time opportunities, and
          conversations about web performance, developer tools, or climbing
          beta.
        </p>
      </div>
      <div className="cta-buttons" style={{ justifyContent: 'center' }}>
        <a href="mailto:nafewmust@gmail.com" className="btn btn-primary">
          Send Me an Email
        </a>
        <a
          href="https://www.linkedin.com/in/nafew-mustafa/"
          className="btn btn-secondary"
          target="_blank"
          rel="noopener noreferrer"
        >
          Connect on LinkedIn
        </a>
      </div>
    </section>
  );
}
