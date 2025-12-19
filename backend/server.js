// --- Import des modules nécessaires ---
const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer"); // pour envoyer des mails

const app = express();
const PORT = 5000;

// --- Middleware (config de base) ---
app.use(express.json()); // permet à Express de lire le corps des requêtes JSON
app.use(
  cors({
    origin: "http://localhost:3000", // autorise ton front React
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"],
  })
);

// --- Configuration du transporteur Nodemailer ---
const transporter = nodemailer.createTransport({
  service: "gmail", 
  auth: {
    user: "axell.castandet@gmail.com", 
    pass: "mudownofwcbuzrlg", // mot de passe d’application
  },
});

// --- Route POST pour recevoir les messages du formulaire ---
app.post(["/", "/accueil"], async (req, res) => {
  const { lastname, firstname, email, phone, message } = req.body;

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
    replyTo: email, // 💡 Permet de répondre directement au visiteur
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
app.listen(PORT, () => {
  console.log(`🚀 Serveur Express lancé sur http://localhost:${PORT}`);
});
