import {
  SiPython,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiReact,
  SiAngular,
  SiTypescript,
  SiFlask,
  SiNodedotjs,
  SiExpress,
  SiSpringboot,
  SiMysql,
  SiPostgresql,
  SiJson,
  SiGit,
  SiGithub,
  SiFigma,
  SiDjango,
  SiCplusplus,
} from "react-icons/si";
import { FaJava, FaAws, FaFileExcel } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";

import './webDevSkills.css';

const WebDev = () => {
  return (
    <section id="skills" className="skills-section">
      <div className="skills-header">
        <span className="section-eyebrow">TECHNICAL ARCHITECTURE</span>
        <h2 className="section-heading">Engineering Stack &amp; Tooling</h2>
        <p className="section-subtitle">
          Core languages, full-stack frameworks, relational data stores, and cloud tooling used to design and ship production systems.
        </p>
      </div>

      <div className="skills-grid">
        <div className="skill-card">
          <div className="skill-card-head">
            <span className="module-code">MOD_01</span>
            <h3>Programming Languages</h3>
          </div>
          <div className="skill-list">
            <div className="skill-item">
              <SiPython size={20} color="#38bdf8" /> Python
            </div>
            <div className="skill-item">
              <SiJavascript size={20} color="#facc15" /> JavaScript (ES6+)
            </div>
            <div className="skill-item">
              <FaJava size={20} color="#f97316" /> Java
            </div>
            <div className="skill-item">
              <SiCplusplus size={20} color="#60a5fa" /> C++
            </div>
          </div>
        </div>

        <div className="skill-card">
          <div className="skill-card-head">
            <span className="module-code">MOD_02</span>
            <h3>Front-End Systems</h3>
          </div>
          <div className="skill-list">
            <div className="skill-item">
              <SiHtml5 size={20} color="#f97316" /> HTML5
            </div>
            <div className="skill-item">
              <SiCss size={20} color="#38bdf8" /> CSS3
            </div>
            <div className="skill-item">
              <SiTypescript size={20} color="#3b82f6" /> TypeScript
            </div>
            <div className="skill-item">
              <SiReact size={20} color="#61DBFB" /> React
            </div>
            <div className="skill-item">
              <SiAngular size={20} color="#ef4444" /> Angular
            </div>
          </div>
        </div>

        <div className="skill-card">
          <div className="skill-card-head">
            <span className="module-code">MOD_03</span>
            <h3>Back-End &amp; APIs</h3>
          </div>
          <div className="skill-list">
            <div className="skill-item">
              <SiFlask size={20} color="#e2e8f0" /> Flask API
            </div>
            <div className="skill-item">
              <SiDjango size={20} color="#4ade80" /> Django
            </div>
            <div className="skill-item">
              <SiNodedotjs size={20} color="#68A063" /> Node.js
            </div>
            <div className="skill-item">
              <SiExpress size={20} color="#e2e8f0" /> Express.js
            </div>
            <div className="skill-item">
              <SiSpringboot size={20} color="#6DB33F" /> Spring Boot
            </div>
          </div>
        </div>

        <div className="skill-card">
          <div className="skill-card-head">
            <span className="module-code">MOD_04</span>
            <h3>Databases &amp; Data</h3>
          </div>
          <div className="skill-list">
            <div className="skill-item">
              <SiMysql size={20} color="#38bdf8" /> MySQL
            </div>
            <div className="skill-item">
              <SiPostgresql size={20} color="#60a5fa" /> PostgreSQL
            </div>
            <div className="skill-item">
              <SiJson size={20} color="#fbbf24" /> JSON
            </div>
          </div>
        </div>

        <div className="skill-card">
          <div className="skill-card-head">
            <span className="module-code">MOD_05</span>
            <h3>Cloud &amp; DevOps Tooling</h3>
          </div>
          <div className="skill-list">
            <div className="skill-item">
              <VscVscode size={20} color="#38bdf8" /> VS Code
            </div>
            <div className="skill-item">
              <FaAws size={20} color="#fbbf24" /> AWS (S3, EC2, Lambda, DynamoDB)
            </div>
            <div className="skill-item">
              <FaFileExcel size={20} color="#4ade80" /> MS Excel
            </div>
            <div className="skill-item">
              <SiGit size={20} color="#f97316" /> Git
            </div>
            <div className="skill-item">
              <SiGithub size={20} color="#f8fafc" /> GitHub
            </div>
            <div className="skill-item">
              <SiFigma size={20} color="#f472b6" /> Figma
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WebDev;
