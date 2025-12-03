import { useEffect } from "react";
import "../css/notreflotte.css";

function NotreFlotte() {

  useEffect(() => {
    document.title = "BA Aquitaine - Notre flotte";
  }, []);

  return (
    <main className="flotte-page">

      {/* Titre */}
      <h1 className="flotte-title">BA Aquitaine - Notre flotte</h1>

      {/* Banderole */}
      <section className="flotte-banner">
        <p>
          Chez BA Aquitaine, nous avançons avec des partenaires qui partagent
          nos exigences de fiabilité et de proximité.  
          Aux côtés de Mondial Relay et DPD, nous assurons chaque jour des
          livraisons rapides, maîtrisées et adaptées à vos besoins.
        </p>
      </section>

      {/* Carte principale */}
      <section className="flotte-card">

        {/* Image */}
        <div className="flotte-image">
          {/* Image plus tard */}
        </div>


        {/* Texte */}
        <div className="flotte-text">
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
          </p>

          <p>
            Proident quis aliquip dolor mollit deserunt laboris. In tempor
            est consequat sint exercitation ullamco ex labore. Quis sed aute.
          </p>

          <ul>
            <li>Adipiscing nisl labore</li>
            <li>Ullamco tempor pariatur</li>
            <li>Incididunt reprehenderit</li>
            <li>Excepteur ad occaecat</li>
          </ul>

          <p>
            Ad nostrud non eiusmod laboris. Elit et veniam mollit commodo duis.
            Eiusmod sit culpa. Excepteur minim anim adipisicing veniam.
          </p>
        </div>

      </section>

    </main>
  );
}

export default NotreFlotte;
