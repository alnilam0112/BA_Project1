import { Routes, Route } from "react-router-dom";
import Header from "./components/header";
import Footer from "./components/footer";
import NosServices from "./components/NosServices";
import NotreFlotte from "./components/notreflotte";

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<h1>Accueil</h1>} />
        <Route path="/nos-services" element={<NosServices />} />
        <Route path="/notreflotte" element={<NotreFlotte />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
