import { useEffect } from "react";
import "../css/NosServices.css";

function NosServices() {

  useEffect(() => {
    document.title = "BA Aquitaine - Nos Services";
  }, []);

  return (
    <main className="services-page">
      <h1 className="services-title">BA Aquitaine - Nos Services</h1>

      <section className="services-container">

        <article className="service-card">
          <div className="service-image"></div>
          <div className="service-content">
            <h2>Lorem ipsum occaecat</h2>
            <p>
              Lorem ipsum in aliquip mollit labore eiusmod. Excepteur laborum nisi.
              Magna ut laboris duis officia id eu do. Dolore nulla consectetur
              consequat occaecat est et.
            </p>
            <p>
              Ex pariatur nostrud. Elit commodo amet voluptate fugiat culpa non
              proident quis sint. Sed sunt exercitation veniam adipisicing ea
              cupidatat reprehenderit aliqua tempor.
            </p>
          </div>
        </article>

        <article className="service-card">
          <div className="service-image"></div>
          <div className="service-content">
            <h2>Lorem ipsum occaecat</h2>
            <p>
              Lorem ipsum in aliquip mollit labore eiusmod. Excepteur laborum nisi.
              Magna ut laboris duis officia id eu do. Dolore nulla consectetur
              consequat occaecat est et.
            </p>
            <p>
              Ex pariatur nostrud. Elit commodo amet voluptate fugiat culpa non
              proident quis sint. Sed sunt exercitation veniam adipisicing ea
              cupidatat reprehenderit aliqua tempor.
            </p>
          </div>
        </article>

        <article className="service-card">
          <div className="service-image"></div>
          <div className="service-content">
            <h2>Lorem ipsum occaecat</h2>
            <p>
              Lorem ipsum in aliquip mollit labore eiusmod. Excepteur laborum nisi.
              Magna ut laboris duis officia id eu do. Dolore nulla consectetur
              consequat occaecat est et.
            </p>
            <p>
              Ex pariatur nostrud. Elit commodo amet voluptate fugiat culpa non
              proident quis sint. Sed sunt exercitation veniam adipisicing ea
              cupidatat reprehenderit aliqua tempor.
            </p>
          </div>
        </article>

      </section>
    </main>
  );
}

export default NosServices;
