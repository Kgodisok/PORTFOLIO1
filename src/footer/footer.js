import { FaWhatsapp, FaEnvelope, FaPhone, FaLinkedinIn, FaMapMarkerAlt } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { SiGithub } from 'react-icons/si';
import usePortfolioData from '../hooks/usePortfolioData';
import './footer.css';

const Footer = () => {
  const data = usePortfolioData();

  if (!data) return null;

  return (
    <footer id="contacts" className="contacts">
      <div className="footer-inner">
        <span className="section-eyebrow">CONNECT</span>
        <h2 className="footer-heading">Contact Information</h2>

        <div className="footer-contact-icons">
          <a href={`https://wa.me/${data.cellPhoneNumber[0]}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp">
            <FaWhatsapp size={24} color="#22c55e" />
          </a>
          <a href={`tel:${data.cellPhoneNumber[0]}`} aria-label="Phone" title="Phone">
            <FaPhone size={22} color="#1e3a5f" />
          </a>
          <a href={`mailto:${data.emailAddress}`} aria-label="Email" title="Email">
            <FaEnvelope size={22} color="#9a7b2f" />
          </a>
          <a href={data.linkedIn} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
            <FaLinkedinIn size={22} color="#0a66c2" />
          </a>
          <a href={data.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
            <SiGithub size={22} color="#172033" />
          </a>
          <a href={data.x} target="_blank" rel="noopener noreferrer" aria-label="X" title="X">
            <FaXTwitter size={22} color="#172033" />
          </a>
        </div>

        <div className="footer-location">
          <FaMapMarkerAlt color="#38bdf8" />
          <span>
            {data.address.city}, {data.address.province}, {data.address.country}, {data.address.code}
          </span>
        </div>

        <div className="footer-rights">
          <p>Built and engineered by Kgodiso Matsepe.</p>
          <p>&copy; {new Date().getFullYear()} All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
