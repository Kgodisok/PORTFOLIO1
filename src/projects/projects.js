import {
  SiReact,
  SiJson,
  SiNodedotjs,
  SiExpress,
  SiMysql,
  SiSupabase,
} from "react-icons/si";
import { FaLaptopCode, FaExternalLinkAlt } from "react-icons/fa";
import './projects.css';

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <div className="projects-header">
        <span className="section-eyebrow">DEPLOYED SYSTEMS</span>
        <h2 className="section-heading">Featured Engineering Project</h2>
      </div>

      <div className="project-card">
        <div className="project-card-top">
          <div className="project-icon-badge">
            <FaLaptopCode color="#4ade80" size={28} />
          </div>
          <div className="project-title-block">
            <span className="project-status">PRODUCTION // LIVE</span>
            <h3>FindRooms | Portmat — Accommodation Marketplace</h3>
          </div>
        </div>

        <p className="project-description">
          Founder &amp; Developer — Independently architected, built, and deployed FindRooms, a full-stack accommodation platform connecting people with listings across South Africa. Built a responsive React frontend with Lazy Loading and Suspense alongside a Node.js/Express.js API and Supabase/MySQL data layer, implementing dynamic search, filtering, and end-to-end production hosting.
        </p>

        <div className="project-stack-row">
          <span className="stack-chip"><SiReact size={16} color="#61DBFB" /> React</span>
          <span className="stack-chip"><SiNodedotjs size={16} color="#68A063" /> Node.js</span>
          <span className="stack-chip"><SiExpress size={16} color="#f2f4f7" /> Express</span>
          <span className="stack-chip"><SiSupabase size={16} color="#3ECF8E" /> Supabase</span>
          <span className="stack-chip"><SiMysql size={18} color="#38bdf8" /> MySQL</span>
          <span className="stack-chip"><SiJson size={15} color="#9a7b2f" /> JSON</span>
        </div>

        <div className="project-actions">
          <a
            href="https://www.findrooms.co.za"
            target="_blank"
            rel="noopener noreferrer"
            className="live-btn"
          >
            View Live System <FaExternalLinkAlt size={13} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
