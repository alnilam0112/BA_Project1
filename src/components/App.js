import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import "../css/App.css";
import Header from "./header";
import Footer from "./footer";

// Composants de la page d'accueil
import { TitrePage, Slider, Presentation, Contact } from "./accueil";

// Page partenaires
import Partenaires from "./partenaires";

function App() {
  return (
    <BrowserRouter>

      <Header />

      <Routes>
        {/* Page d'accueil */}
        <Route
          path="/accueil"
          element={
            <>
              <TitrePage />
              <Slider />
              <Presentation />
              <Contact />
            </>
          }
        />

        {/* Page partenaires */}
        <Route path="/partenaires" element={<Partenaires />} />
      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;



