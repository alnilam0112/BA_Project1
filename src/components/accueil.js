import '../css/accueil.css';
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { MdLocationOn } from "react-icons/md";
import { useState } from 'react';



export function TitrePage() {
    return <h1>BA Aquitaine — Votre partenaire logistique en Gironde</h1>;
}

export function Slider() {
    return (
        <div className="slider-container">

            {/* Flèches de navigation */}
            <div className="swiper-button-prev"></div>
            <div className="swiper-button-next"></div>

            <Swiper
                modules={[Navigation, Pagination]}
                navigation={{ nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" }}
                pagination={{ clickable: true, el: ".custom-pagination" }}
                slidesPerView={1}
            >

                {/* Slide 1 */}
                <SwiperSlide>
                    <div className="slide-content">

                        {/* Bloc (gauche) */}
                        <div className="slide-text">
                            <h2>Nos services</h2>
                            <p>
                                Lorem ipsum occaecat et velit consectetur enim nostrud ea laborum dolor id ex. Officia aute aliqua sint sed cupidatat. Pariatur amet duis anim excepteur do non cillum nulla voluptate mollit.
                                Ut est proident quis laboris incididunt fugiat irure in. Sit eiusmod commodo esse ullamco.
                                <br></br>
                                Qui nisi aliquip reprehenderit sunt tempor exercitation eu.
                                <br></br><br></br>
                                Lorem ipsum occaecat et velit consectetur enim nostrud ea laborum dolor id ex. Officia aute aliqua sint sed cupidatat. Pariatur amet duis anim excepteur do non cillum nulla voluptate mollit.
                                <br></br><br></br>
                                Ut est proident quis laboris incididunt fugiat irure in. Sit eiusmod commodo esse ullamco. Qui nisi aliquip reprehenderit sunt tempor exercitation eu.
                            </p>


                            <a href="#nosservices">
                                <i class="bi bi-eye"></i>
                                Voir plus...
                            </a>
                        </div>

                        {/* Bloc (droite) */}
                        <div className="slide-image">
                            <img
                                src="/img/sliderexemple2.avif"
                                alt="Nos services"
                            />
                        </div>

                    </div>
                </SwiperSlide>

                {/* Slide 2 */}
                <SwiperSlide>
                    <div className="slide-content">

                        {/* Bloc (gauche) */}
                        <div className="slide-text">
                            <h2>Nos clients</h2>
                            <p>
                                Lorem ipsum occaecat et velit consectetur enim nostrud ea laborum dolor id ex. Officia aute aliqua sint sed cupidatat. Pariatur amet duis anim excepteur do non cillum nulla voluptate mollit.
                                Ut est proident quis laboris incididunt fugiat irure in. Sit eiusmod commodo esse ullamco.
                                <br></br>
                                Qui nisi aliquip reprehenderit sunt tempor exercitation eu.
                                <br></br><br></br>
                                Lorem ipsum occaecat et velit consectetur enim nostrud ea laborum dolor id ex. Officia aute aliqua sint sed cupidatat. Pariatur amet duis anim excepteur do non cillum nulla voluptate mollit.
                                <br></br><br></br>
                                Ut est proident quis laboris incididunt fugiat irure in. Sit eiusmod commodo esse ullamco. Qui nisi aliquip reprehenderit sunt tempor exercitation eu.
                            </p>


                            <a href="#nosservices" className="voirplus">
                                <i class="bi bi-eye"></i>
                                Voir plus...
                            </a>

                        </div>

                        {/* Bloc (droite) */}
                        <div className="slide-image">
                            <img
                                src="/img/sliderexemple2.avif"
                                alt="Nos clients"
                            />
                        </div>

                    </div>
                </SwiperSlide>

                {/* Slide 3 */}
                <SwiperSlide>
                    <div className="slide-content">

                        {/* Bloc (gauche) */}
                        <div className="slide-text">
                            <h2>Notre flotte</h2>
                            <p>
                                Lorem ipsum occaecat et velit consectetur enim nostrud ea laborum dolor id ex. Officia aute aliqua sint sed cupidatat. Pariatur amet duis anim excepteur do non cillum nulla voluptate mollit.
                                Ut est proident quis laboris incididunt fugiat irure in. Sit eiusmod commodo esse ullamco.
                                <br></br>
                                Qui nisi aliquip reprehenderit sunt tempor exercitation eu.
                                <br></br><br></br>
                                Lorem ipsum occaecat et velit consectetur enim nostrud ea laborum dolor id ex. Officia aute aliqua sint sed cupidatat. Pariatur amet duis anim excepteur do non cillum nulla voluptate mollit.
                                <br></br><br></br>
                                Ut est proident quis laboris incididunt fugiat irure in. Sit eiusmod commodo esse ullamco. Qui nisi aliquip reprehenderit sunt tempor exercitation eu.
                            </p>


                            <a href="#nosservices">
                                <i class="bi bi-eye"></i>
                                Voir plus...
                            </a>
                        </div>

                        {/* Bloc (droite) */}
                        <div className="slide-image">
                            <img
                                src="/img/sliderexemple2.avif"
                                alt="Notre flotte"
                            />
                        </div>

                    </div>
                </SwiperSlide>
            </Swiper>

            {/* Pagination (points) */}
            <div className="custom-pagination"></div>
        </div>
    );
}

export function Presentation() {
    return (
        <div>
            <h2 className="blocText">Qui sommes-nous ?</h2>
            <p className="blocText">
                Lorem ipsum quis dolor aliqua enim labore incididunt adipiscing voluptate cillum commodo est deserunt. Magna nisi sint id nostrud. Consectetur velit eu cupidatat. Elit pariatur ea culpa non. Amet irure eiusmod anim nulla laboris.
                Cillum sed aliqua. Qui nostrud adipiscing mollit ex pariatur veniam sint.
                <br></br><br></br>
                Irure do aliquip occaecat. Est tempor in ea laborum eiusmod quis ad consequat incididunt eu. Excepteur aute sit nisi dolor commodo reprehenderit sunt exercitation culpa velit.
                Labore ullamco ut fugiat. Amet magna non dolore consectetur. Elit minim proident voluptate id et cupidatat enim officia duis deserunt. Esse minim ea in sed elit. Eu deserunt consectetur anim consequat velit irure enim veniam. Laborum nostrud excepteur ad.
                <br></br><br></br>
                Pariatur occaecat ut laboris mollit ullamco proident eiusmod commodo incididunt id non.
                Est sint cillum aliqua voluptate esse nulla qui labore aute aliquip nisi. Amet duis adipiscing quis. Sit officia magna fugiat sunt dolor ex do.
                Cupidatat culpa exercitation tempor reprehenderit dolore et. Occaecat qui proident ut consectetur. Sint sunt dolore reprehenderit veniam do adipiscing aute deserunt.
            </p>
        </div>
    );
}

export function Contact() {
    const [loading, setLoading] = useState(false);

    const formFields = [
        { label: "Nom *", id: "lastname", type: "text", name: "lastname" },
        { label: "Prénom *", id: "firstname", type: "text", name: "firstname" },
        { label: "Email *", id: "email", type: "email", name: "email" },
        { label: "Téléphone *", id: "phone", type: "tel", name: "phone" },
        { label: "Message *", id: "message", type: "textarea", name: "message" },
    ];

    const googleMapsUrl = "https://www.google.com/maps/place/Votre+Adresse";

    return (
        <div className="contact-section" id="contact">
            <div className="split-container">

                {/* gauche */}
                <div className="form-container">
                    <h2>Contactez-nous</h2>
                    <form className="contact-form"
                        onSubmit={async (e) => {
                            e.preventDefault();
                            if (loading) return; // éviter les soumissions multiples
                            const formData = {
                                lastname: e.target.lastname.value.trim(), // trim pour enlever les espaces inutiles
                                firstname: e.target.firstname.value.trim(),
                                email: e.target.email.value.trim(),
                                phone: e.target.phone.value.trim(),
                                message: e.target.message.value.trim(),
                            };

                            if (formData.lastname.length == 0 || formData.firstname.length == 0 || formData.email.length == 0 || formData.message.length == 0) { // champs obligatoires
                                alert("Veuillez remplir tous les champs obligatoires.");
                                return;
                            }

                            const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email); // validation simple pour l’email
                            if (!emailOk) {
                                alert("Email invalide.");
                                return;
                            }

                            try {
                                setLoading(true);
                                const response = await fetch("http://localhost:5000/accueil", {
                                    method: "POST",
                                    headers: {
                                        "Content-Type": "application/json",
                                    },
                                    body: JSON.stringify(formData),
                                });

                                const data = await response.json().catch(() => ({}));
                                if (!response.ok) {
                                    alert(data?.message || "Erreur lors de l'envoi du formulaire.");
                                    return;
                                }

                                alert("Formulaire envoyé avec succès !");
                                e.target.reset(); // réinitialiser le formulaire
                            } catch (error) {
                                alert("Erreur réseau : serveur indisponible.");
                                console.error("Erreur:", error);
                            } finally {
                                setLoading(false);
                            }
                        }

                        }>
                        {formFields.map((field) => (
                            <div key={field.id} className="form-group">
                                <label htmlFor={field.id}>{field.label} :</label>
                                {field.type === "textarea" ? (
                                    <textarea
                                        id={field.id}
                                        name={field.name}
                                        required
                                    />
                                ) : (
                                    <input
                                        type={field.type}
                                        id={field.id}
                                        name={field.name}
                                        required
                                    />
                                )}
                            </div>
                        ))}
                        <button type="submit" disabled={loading}> {loading ? "Envoi en cours..." : "Envoyer"}</button>
                    </form>
                </div>

                {/* droite */}
                <div className="map-container">
                    <h2 className="map-title">
                        <MdLocationOn className="map-icon" />
                        Nous sommes ici !
                    </h2>

                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2832.6831355093987!2d-0.7171094242384785!3d44.76687657969517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd54dc7d9af62f73%3A0xa2794bdef3cbce53!2sZI%20Auguste%2C%203%20Chem.%20d&#39;Auguste%2C%2033610%20Cestas!5e0!3m2!1sfr!2sfr!4v1764688191784!5m2!1sfr!2sfr"
                        width="600"
                        height="400"
                        style={{ borderRadius: 6, border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>

                </div>


            </div>
        </div>

    );
}

