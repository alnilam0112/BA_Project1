import "../css/footer.css";
import { FaFacebook, FaLinkedin } from "react-icons/fa";
import { Link } from "react-router-dom";


function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

        {/* Mentions légales */}
        <Link to="/mentions-legales" className="footer-link">
          Mentions légales
        </Link>
        
        {/* Cookies */}
        <Link to="/cookies" className="footer-link">
          Cookies
        </Link>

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
