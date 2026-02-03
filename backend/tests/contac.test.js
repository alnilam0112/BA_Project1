const request = require("supertest");
const app = require("../server");

// Mock nodemailer : pour éviter d’envoyer de vrais emails pendant les tests
jest.mock("nodemailer", () => ({
  createTransport: jest.fn(() => ({
    sendMail: jest.fn().mockResolvedValue({ response: "OK" }),
  })),
}));

describe("POST /accueil", () => {
  test("200 : Les données sont valides", async () => {
    const res = await request(app).post("/accueil").send({
      lastname: "Dupont",
      firstname: "Jean",
      email: "jean@test.com",
      phone: "0600000000",
      message: "Bonjour",
    });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
  });

  test("400 : email invalide", async () => {
    const res = await request(app).post("/accueil").send({
      lastname: "Dupont",
      firstname: "Jean",
      email: "jean@test", // ❌ invalide
      phone: "0600000000",
      message: "Bonjour",
    });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  test("400 : champ obligatoire manquant", async () => {
    const res = await request(app).post("/accueil").send({
      lastname: "Dupont",
      firstname: "Jean",
      email: "jean@test.com",
      phone: "0600000000",
      // message manquant
    });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });
});


