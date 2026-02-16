import ReactDOM from "react-dom/client";
import { App } from "./src/App";

function initializeReactApp() {
  const containerReactPostsList = document.getElementById("react-young-evaluations-results");

  if (containerReactPostsList) {
    const root = ReactDOM.createRoot(containerReactPostsList);
    root.render(<App />);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeReactApp);
} else {
  initializeReactApp();
}
