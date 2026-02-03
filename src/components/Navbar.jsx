export default function Navbar() {
  const handleClick = (e, targetId) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav>
      <div className="logo">NAFEW</div>
      <ul className="nav-links">
        <li>
          <a href="#work" onClick={(e) => handleClick(e, '#work')}>
            Work
          </a>
        </li>
        <li>
          <a href="#experience" onClick={(e) => handleClick(e, '#experience')}>
            Experience
          </a>
        </li>
        <li>
          <a href="#hobbies" onClick={(e) => handleClick(e, '#hobbies')}>
            About
          </a>
        </li>
        <li>
          <a href="#contact" onClick={(e) => handleClick(e, '#contact')}>
            Contact
          </a>
        </li>
      </ul>
    </nav>
  );
}
