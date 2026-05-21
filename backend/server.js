// --- Import des modules nécessaires ---
const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer"); // pour envoyer des mails

const app = express();
const PORT = 5000;
require("dotenv").config(); // pour charger les variables d’environnement

// --- Middleware ---
app.use(express.json()); // permet à Express de lire le corps des requêtes JSON
app.use(
  cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
  }),
);

app.options("*", cors()); // pour répondre aux requêtes préliminaires CORS

// --- Configuration du transporteur Nodemailer ---
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

/**
 * Fonction pour valider une adresse email simple
 * Regex basique : doit contenir un texte, suivi de @, suivi d’un autre texte, suivi d’un point et d’un domaine
 * @param {*} email
 * @return {boolean} true si l’email est valide, false sinon
 */
function isValidEmail(email) {
  if (typeof email !== "string") return false;
  const trimmed = email.trim();
  // Regex simple : texte@texte.domaine
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

// --- Route POST pour recevoir les messages du formulaire ---
app.post(["/", "/accueil"], async (req, res) => {
  const { lastname, firstname, email, phone, message } = req.body;

  // Vérification des champs obligatoires
  if (!lastname || !firstname || !email || !message) {
    return res.status(400).json({
      success: false,
      message: "Veuillez remplir tous les champs obligatoires.",
    });
  }

  // Validation de l'email
  if (!isValidEmail(email)) {
    return res.status(400).json({
      success: false,
      message: "Adresse email invalide.",
    });
  }

  console.log("Nouveau message reçu :", req.body);

  // --- Préparer le contenu de l'email ---
  const mailOptions = {
    from: email, // l’adresse du visiteur
    to: "axell.castandet@gmail.com",
    subject: `Nouveau message de ${firstname} ${lastname}`,
    text: `
      Vous avez reçu un nouveau message depuis le site web :

      Nom : ${lastname}
      Prénom : ${firstname}
      Email du visiteur : ${email}
      Téléphone : ${phone}

      Message :
      ${message}
    `,
    replyTo: email, // Permet de répondre directement au visiteur
  };

  try {
    // --- Envoi du mail ---
    const info = await transporter.sendMail(mailOptions);
    console.log("✅ Email envoyé :", info.response);

    res.status(200).json({
      success: true,
      message: "Message bien reçu et email envoyé !",
    });
  } catch (error) {
    console.error("❌ Erreur d'envoi d'email :", error);
    res.status(500).json({
      success: false,
      message: "Erreur lors de l'envoi de l'email",
    });
  }
});

// --- Lancer le serveur ---
if (process.env.NODE_ENV !== "test") {
  app.listen(PORT, () => {
    console.log(`🚀 Serveur Express lancé sur http://localhost:${PORT}`);
  });
}

module.exports = app; // pour les tests
