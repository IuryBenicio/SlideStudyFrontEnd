import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./GlobalStyles.css";
import HeaderCM from "./Components/Header/Header";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HeaderCM />
    <App />
  </StrictMode>
);
