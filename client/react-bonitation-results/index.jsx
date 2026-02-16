import ReactDOM from "react-dom/client";
import { App } from "./src/App";

function initializeReactApp() {
  const containerReactPostsList = document.getElementById("react-bonitation-results");

  if (containerReactPostsList) {
    const root = ReactDOM.createRoot(document.getElementById("react-bonitation-results"));
    root.render(<App />);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeReactApp);
} else {
  initializeReactApp();
}
