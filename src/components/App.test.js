import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

// Mock Accueil : évite Swiper
jest.mock("./Accueil", () => ({
  __esModule: true,
  TitrePage: () => (
    <h1>BA Aquitaine — Votre partenaire logistique en Gironde</h1>
  ),
  Slider: () => null,
  Presentation: () => null,
  Contact: () => null,
}));

// jest.mock pour éviter de gérer le Header et Footer dans ce test
// test plus rapide et plus ciblé sur le contenu de la page d'accueil
jest.mock("./Header", () => ({ __esModule: true, default: () => null }));
jest.mock("./Footer", () => ({ __esModule: true, default: () => null }));

test("affiche le titre", () => {
  render(
    <MemoryRouter initialEntries={["/"]}>
      <App />
    </MemoryRouter>,
  );

  expect(screen.getByText(/Votre partenaire logistique/i)).toBeInTheDocument();
});
