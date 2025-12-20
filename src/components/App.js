import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import "../css/App.css";
import Header from "./Header";
import Footer from "./Footer";

// Composants de la page d'accueil
import { TitrePage, Slider, Presentation, Contact } from "./Accueil";

// autres pages
import Partenaires from "./Partenaires";
import NosServices from "./NosServices";
import NotreFlotte from "./NotreFlotte";
import MentionsLegales from "./MentionsLegales";
import Cookies from "./Cookies";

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


