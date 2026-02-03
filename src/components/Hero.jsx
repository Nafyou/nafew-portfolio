export default function Hero() {
  const handleClick = (e, targetId) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <div className="greeting">Hi, I'm Nafew Mustafa</div>
          <h1 className="hero-title">Frontend Engineer</h1>
          <p className="hero-subtitle">React · TypeScript · System Design</p>
          <p className="hero-description">
            I build production-ready web experiences and developer tools.
            Currently at AT&T, creating systems that serve 100+ internal teams.
          </p>
          <div className="cta-buttons">
            <a
              href="#work"
              className="btn btn-primary"
              onClick={(e) => handleClick(e, '#work')}
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="btn btn-secondary"
              onClick={(e) => handleClick(e, '#contact')}
            >
              Let's Connect
            </a>
          </div>
        </div>
        <div className="hero-image">
          <div className="profile-placeholder">👨‍💻</div>
        </div>
      </div>
    </section>
  );
}
