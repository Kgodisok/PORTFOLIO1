import usePortfolioData from "../hooks/usePortfolioData";
import HardwareShowcase from "./HardwareShowcase";
import "./aboutMe.css";

const AboutMe = () => {
  const data = usePortfolioData();

  if (!data) return <div className="hero-loading">Initializing telemetry...</div>;

  return (
    <section id="about" className="hero-section">
      <div className="hero-container">
        <div className="hero-top">
          <div className="hero-identity">
            <div className="hero-profile-lockup">
              <div className="hero-avatar-wrap">
                <img
                  src="/images/profilePhoto.png"
                  alt={`${data.name} ${data.surname}`}
                  className="hero-avatar"
                />
              </div>
              <span className="section-eyebrow">SOFTWARE DEVELOPER</span>
            </div>
            <h1 className="hero-name">
              Matsepe <span className="hero-name-accent">Kgodiso</span>
            </h1>
            <p className="hero-role">
              Full-stack development &bull; React &bull; Node.js &bull; Python
            </p>

            <div className="hero-metrics">
              <div className="metric-box">
                <span className="metric-val">Full-Stack</span>
                <span className="metric-lbl">DEVELOPMENT</span>
              </div>
              <div className="metric-box">
                <span className="metric-val">Meta</span>
                <span className="metric-lbl">CERTIFIED TRAINING</span>
              </div>
              <div className="metric-box">
                <span className="metric-val">FindRooms</span>
                <span className="metric-lbl">LIVE PROJECT</span>
              </div>
            </div>

            <div className="hero-cta-row">
              <a href="#projects" className="hero-btn-secondary">
                View Projects
              </a>
              <a
                href="/myDocuments/Kgodiso_Matsepe_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-btn-primary"
              >
                Download Resume
              </a>
            </div>
          </div>
          <HardwareShowcase />
        </div>
        <div className="prf-summary" role="region" aria-label="Profile summary terminal">
          <div className="prf-terminal-bar">
            <div className="prf-terminal-dots" aria-hidden="true">
              <span className="prf-dot prf-dot-red" />
              <span className="prf-dot prf-dot-yellow" />
              <span className="prf-dot prf-dot-green" />
            </div>
            <span className="prf-terminal-title">MINGW64 ~/portfolio/profile</span>
          </div>
          <div className="prf-terminal-body">
            <div className="prf-command">
              <span className="prf-user">kgodiso@pretoria</span>
              <span className="prf-machine"> MINGW64 </span>
              <span className="prf-path">~/portfolio/profile</span>
              <span className="prf-branch"> (main)</span>
              <span className="prf-dollar"> $ </span>
              <span className="prf-cmd">cat about-me.txt</span>
            </div>
            <p className="prf-output">{data.myProfileSummary}</p>
            <div className="prf-command prf-cursor-line" aria-hidden="true">
              <span className="prf-user">kgodiso@pretoria</span>
              <span className="prf-machine"> MINGW64 </span>
              <span className="prf-path">~/portfolio/profile</span>
              <span className="prf-branch"> (main)</span>
              <span className="prf-dollar"> $ </span>
              <span className="prf-cursor" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
