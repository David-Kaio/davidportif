import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import "./studio.css";
import "./premium.css";
import "./blue-identity.css";
import "./violet-identity.css";
import { PreferencesProvider } from "./lib/preferences";

createRoot(document.getElementById("root")!).render(
  <PreferencesProvider>
    <App />
  </PreferencesProvider>,
);
