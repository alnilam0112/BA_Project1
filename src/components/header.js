import '../css/header.css';
import { Link } from "react-router-dom";

function Header() {
  return (

    <header className="header">
      <div className="navbar">

        <div className="logo">
          <Link to="/accueil">
          <img src="/img/logo.png" alt="Logo" className="logo-img" />
          </Link>
        </div>

        <nav className="nav">
  <ul className="nav-list">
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
      <Link to="/contact" className="nav-link">
        <i className="bi bi-telephone"></i>
        Contact
      </Link>
    </li>
  </ul>
</nav>

      </div>
    </header>


  );
}

export default Header;