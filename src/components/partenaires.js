import "../css/partenaires.css";

function PartenaireCard({ logo, alt, title, description, className }) {
  return (
    <div className={`partenaire-card ${className}`}>
      <img src={logo} alt={alt} className="partenaire-logo" />
      <h3>{title}</h3>
      <p>
        {description.split("\n").map((line, index) => (
          <span key={index}>
            {line}
            <br />
          </span>
        ))}
      </p>
    </div>
  );
}

function Partenaires() {
  const partenaires = [
    {
      logo: "/img/dpdlogo.png",
      alt: "Logo DPD",
      title: "Notre partenaire DPD",
      className: "partenaire-dpd",
      description: `Lorem ipsum eiusmod nisi sunt. Commodo pariatur incididunt ex laborum do proident sit. Dolor aliquip nostrud magna nulla ea adipiscing.\n
Duis culpa quis consequat :\n
• Reprehenderit occaecat \n
• Reprehenderit occaecat \n
• Reprehenderit occaecat \n
• Reprehenderit occaecat \n
Elit deserunt officia aute dolore fugiat. Voluptate sed non mollit ullamco esse id est velit excepteur irure exercitation. Enim anim in. Et tempor labore ad cupidatat. Consectetur laboris ut eu veniam aliqua minim sint amet cillum qui consequat. Enim nostrud excepteur culpa reprehenderit.\n
Elit officia deserunt occaecat ea tempor mollit cillum labore. Proident sunt aliqua amet velit sed nulla adipiscing exercitation aliquip. Cupidatat laborum magna quis est eu non. Ut id qui ullamco.`,
    },
    {
      logo: "/img/mondialrelaylogo.png",
      alt: "Logo Mondial Relay",
      title: "Notre partenaire Mondial Relay",
      className: "partenaire-mondialrelay",
      description: `Lorem ipsum eiusmod nisi sunt. Commodo pariatur incididunt ex laborum do proident sit. Dolor aliquip nostrud magna nulla ea adipiscing.\n
Duis culpa quis consequat :\n
• Reprehenderit occaecat \n
• Reprehenderit occaecat \n
• Reprehenderit occaecat \n
• Reprehenderit occaecat \n
Elit deserunt officia aute dolore fugiat. Voluptate sed non mollit ullamco esse id est velit excepteur irure exercitation. Enim anim in. Et tempor labore ad cupidatat. Consectetur laboris ut eu veniam aliqua minim sint amet cillum qui consequat. Enim nostrud excepteur culpa reprehenderit.\n
Elit officia deserunt occaecat ea tempor mollit cillum labore. Proident sunt aliqua amet velit sed nulla adipiscing exercitation aliquip. Cupidatat laborum magna quis est eu non. Ut id qui ullamco.`,
    },
  ];

  return (
    <div className={`partenaires-page ${partenaires.className}`}>
      <h1>BA Aquitaine — Votre partenaire logistique en Gironde</h1>
      <div className="chapo">
        <h2>
          Chez BA Aquitaine, nous avançons avec des partenaires qui partagent
          nos exigences de fiabilité et de proximité. <br></br>
          Aux côtés de Mondial Relay et DPD, nous assurons chaque jour des
          livraisons rapides, maîtrisées et adaptées à vos besoins.
        </h2>
      </div>
      <div className="partenaires-container">
        {partenaires.map((partenaire, index) => (
          <PartenaireCard key={index} {...partenaire} />
        ))}
      </div>
    </div>
  );
}

export default Partenaires;
