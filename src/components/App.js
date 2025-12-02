import '../css/App.css';
import Header from './header';
import Accueil, { Contact, Presentation, Slider, TitrePage } from './accueil';
import Footer from './footer';

function App() {
  return (
    <div>
      <div>
        <Header />
      </div>

      <div>
        <TitrePage /> , <Slider />, <Presentation />, <Contact/>
      </div>

      <div>
        <Footer />
      </div>
    </div>
  );
}

export default App;

