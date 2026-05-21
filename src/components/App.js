// import des bibliothèques nécessaires
import { Routes, Route, Navigate } from "react-router-dom";

// import des styles et des composants généraux
import "../css/App.css";
import Header from "./Header";
import Footer from "./Footer";

// import des composants des différentes pages
import { TitrePage, Slider, Presentation, Contact } from "./Accueil";
import Partenaires from "./Partenaires";
import NosServices from "./NosServices";
import NotreFlotte from "./NotreFlotte";
import MentionsLegales from "./MentionsLegales";
import Cookies from "./Cookies";

// Routeur principal de l'application, gère la navigation entre les différentes pages
function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <TitrePage />
              <Slider />
              <Presentation />
              <Contact />
            </>
          }
        />
        <Route path="/accueil" element={<Navigate to="/" />} />
        <Route path="/partenaires" element={<Partenaires />} />
        <Route path="/services" element={<NosServices />} />
        <Route path="/notreflotte" element={<NotreFlotte />} />
        <Route path="/mentions-legales" element={<MentionsLegales />} />
        <Route path="/cookies" element={<Cookies />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
