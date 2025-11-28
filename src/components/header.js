import '../css/header.css';

function Header() {
  return (

    <header className="header">
      <div className="navbar">

        <div className="logo">
          <a href="#accueil"><img src="/img/logo.png" alt="Logo" className="logo-img" /></a>
        </div>

        <nav class="nav">
  <ul class="nav-list">
    <li class="nav-item">
      <a href="#accueil" class="nav-link">
        <i class="bi bi-house-door"></i>
        Accueil
      </a>
    </li>
    <li class="nav-item">
      <a href="#services" class="nav-link">
        <i class="bi bi-gear"></i>
        Nos services
      </a>
    </li>
    <li class="nav-item">
      <a href="#nosclients" class="nav-link">
        <i class="bi bi-people"></i>
        Nos clients
      </a>
    </li>
    <li class="nav-item">
      <a href="#notreflotte" class="nav-link">
        <i class="bi bi-truck"></i>
        Notre flotte
      </a>
    </li>
    <li class="nav-item">
      <a href="#contact" class="nav-link">
        <i class="bi bi-telephone"></i>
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