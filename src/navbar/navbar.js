import './navbar.css';

const NavBar = () => {
  return (
    <header className="nav-header">
      <nav className="nav-bar">
        <a href="#about" className="nav-brand">
          KGODISO MATSEPE
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#terminal">Terminal</a>
          <a href="#education">Education</a>
          <a href="#contacts">Contacts</a>
        </div>

        <div className="nav-status" title="Pretoria, South Africa">
          <span className="status-led" />
          <span>PRETORIA.ZA</span>
        </div>
      </nav>
    </header>
  );
};

export default NavBar;
