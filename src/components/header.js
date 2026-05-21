import "../css/header.css";
import { Link } from "react-router-dom";
import { useState } from "react";
import { HashLink } from "react-router-hash-link";

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="navbar">
        <div className="logo">
          <Link to="/accueil">
            <img src="/img/logo.png" alt="Logo" className="logo-img" />
          </Link>
        </div>

        <nav className="nav">
          <div
            className={`burger ${open ? "active" : ""}`}
            onClick={() => setOpen(!open)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>

          <ul className={`nav-list ${open ? "active" : ""}`}>
            <li className="nav-item">
              <Link to="/accueil" className="nav-link">
                <i className="bi bi-house-door"></i>
                Accueil
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/services" className="nav-link">
                <i className="bi bi-gear"></i>
                Nos services
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/partenaires" className="nav-link">
                <i className="bi bi-people"></i>
                Nos partenaires
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/notreflotte" className="nav-link">
                <i className="bi bi-truck"></i>
                Notre flotte
              </Link>
            </li>
            <li className="nav-item">
              <HashLink to="/#contact" className="nav-link">
                <i className="bi bi-telephone"></i>
                Contact
              </HashLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
