import "../css/header.css";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <div className="navbar">
        <div className="logo">
          <img src="/img/logo.png" alt="Logo" className="logo-img" />
        </div>

        <nav className="nav">
          <ul className="nav-list">
            <li className="nav-item">
              <Link to="/" className="nav-link">Accueil</Link>
            </li>

            <li className="nav-item">
              <Link to="/nos-services" className="nav-link">Services</Link>
            </li>

            <li className="nav-item">
              <Link to="/nosclients" className="nav-link">Nos clients</Link>
            </li>

            <li className="nav-item">
              <Link to="/notreflotte" className="nav-link">Notre flotte</Link>
            </li>

            <li className="nav-item">
              <Link to="/contact" className="nav-link">Contact</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
