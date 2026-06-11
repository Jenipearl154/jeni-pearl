export default function Navbar({ links }) {
  return (
    <header className="navbar">
      <a className="brand" href="#home">
        <span className="brand-mark">JP</span>
        <span>
          Jeni Pearl R
          <small>AI & Full-Stack Portfolio</small>
        </span>
      </a>

      <nav className="nav-links" aria-label="Primary">
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>

      <a className="nav-cta" href="#contact">
        Contact Me
      </a>
    </header>
  );
}
