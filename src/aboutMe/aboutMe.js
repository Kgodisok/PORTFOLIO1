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
        <p className="prf-summary">{data.myProfileSummary}</p>
      </div>
    </section>
  );
};

export default AboutMe;
