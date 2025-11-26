import '../css/header.css';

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
              <a href="#accueil" className="nav-link">
                <img src="/img/icons/house-door.svg" alt="accueil" />
                Accueil
              </a>
            </li>

            <li className="nav-item">
              <a href="#services" className="nav-link">
                <img src="/img/icons/person-gear.svg" alt="services" />
                Services
              </a>
            </li>

            <li className="nav-item">
              <a href="#nosclients" className="nav-link">
                <img src="/img/icons/person.svg" alt="nos clients" />
                Nos clients
              </a>
            </li>

            <li className="nav-item">
              <a href="#notreflotte" className="nav-link">
                <img src="/img/icons/truck.svg" alt="notre flotte" />
                Notre flotte
              </a>
            </li>

            <li className="nav-item">
              <a href="#contact" className="nav-link">
                <img src="/img/icons/telephone.svg" alt="contact" />
                Contact
              </a>
            </li>
          </ul>

        </nav>
      </div>
    </header>


  );
}

export default Header;