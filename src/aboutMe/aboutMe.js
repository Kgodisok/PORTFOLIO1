import { Typewriter } from "react-simple-typewriter";
import usePortfolioData from "../hooks/usePortfolioData";
import "./aboutMe.css";

const AboutMe = () => {
  const data = usePortfolioData();

  if (!data) return <div className="hero-loading">Initializing telemetry...</div>;

  return (
    <section id="about" className="hero-section">
      <div className="hero-container">
        <div className="hero-top">
          <div className="hero-avatar-wrap">
            <div className="avatar-ring" />
            <img
              src="/images/profilePhoto.png"
              alt={`${data.name} ${data.surname}`}
              className="hero-avatar"
            />
          </div>

          <div className="hero-identity">
            <span className="section-eyebrow">
              FUTURE SOFTWARE &amp; SYSTEMS ENGINEER
            </span>
            <h1 className="hero-name">
              Matsepe <span className="hero-name-accent">Kgodiso</span>
            </h1>
            <p className="hero-role">
              DJ &amp; Software Engineer &bull; Founder of FindRooms &bull; Meta Certified
            </p>

            <div className="hero-metrics">
              <div className="metric-box">
                <span className="metric-val">23+</span>
                <span className="metric-lbl">VERIFIED CERTS</span>
              </div>
              <div className="metric-box">
                <span className="metric-val">83% / 78%</span>
                <span className="metric-lbl">MATH &amp; PHYSICS</span>
              </div>
              <div className="metric-box">
                <span className="metric-val">FULL-STACK</span>
                <span className="metric-lbl">PRODUCTION APPS</span>
              </div>
            </div>

            <div className="hero-cta-row">
              <a href="#showcase" className="hero-btn-primary">
                Launch 360° Revuelto SV
              </a>
              <a href="#projects" className="hero-btn-secondary">
                Inspect Engineering Work
              </a>
            </div>
          </div>
        </div>

        <div className="terminal-card">
          <div className="terminal-bar">
            <div className="terminal-dots">
              <span className="t-dot red" />
              <span className="t-dot amber" />
              <span className="t-dot green" />
            </div>
            <span className="terminal-title">kgodiso@pretoria: MINGW64 ~/portfolio (main)</span>
          </div>
          <div className="hero-bash-lines">
            <div className="hero-bash-cmd">
              <span className="hb-user">kgodiso@pretoria</span>
              <span className="hb-env"> MINGW64 </span>
              <span className="hb-path">~/portfolio</span>
              <span className="hb-branch"> (main)</span>
              <span> $ cat ./engineer_profile.txt</span>
            </div>
          </div>
          <p className="prf-summary">
            <Typewriter
              words={[data.myProfileSummary]}
              loop={1}
              cursor
              typeSpeed={35}
            />
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
