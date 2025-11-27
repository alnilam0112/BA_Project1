import "../css/footer.css";
import { FaFacebook, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

        {/* Mentions légales */}
        <a href="/mentions-legales" className="footer-link">
          Mentions légales
        </a>
        
        {/* Cookies */}
        <a href="/cookies" className="footer-link">
          Cookies
        </a>

        {/* Facebook */}
        <a
          href="https://www.facebook.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-icon"
        >
          <FaFacebook />
        </a>

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-icon"
        >
          <FaLinkedin />
        </a>


      </div>
    </footer>
  );
}

export default Footer;
