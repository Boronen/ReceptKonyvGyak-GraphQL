import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { ReceptProvider } from "./contexts/ReceptProvider.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ReceptProvider>
      <App />
    </ReceptProvider>
  </StrictMode>,
);
