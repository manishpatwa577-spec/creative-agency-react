export default function Navbar() {
  return (
    <header className="navbar-container">
      <a href="#home" className="brand-logo">
        <div className="brand-icon">L</div>
        <span>Lame dev agency</span>
      </a>

      <ul className="nav-menu hidden md:flex">
        <li><a href="#home" className="nav-link">Home</a></li>
        <li><a href="#about" className="nav-link">About Us</a></li>
        <li><a href="#feature-showcase" className="nav-link">Showcase</a></li>
        <li><a href="#profile" className="nav-link">Capabilities</a></li>
        <li><a href="#pricing" className="nav-link">Pricing</a></li>
      </ul>

      <a href="#contact" className="nav-cta">Let&apos;s Talk ✨</a>
    </header>
  );
}