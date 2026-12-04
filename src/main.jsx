import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createPortal } from "react-dom";
import CardIdentificador from "./Identificador.jsx";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
    {createPortal(
      <CardIdentificador />,
      document.getElementById("card-identificador")
    )}
  </StrictMode>
);