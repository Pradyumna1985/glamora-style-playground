import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

if (import.meta.env.PROD && "serviceWorker" in navigator) {
  const appBase = new URL(import.meta.env.BASE_URL, window.location.href);
  const workerUrl = new URL("sw.js", appBase);
  void navigator.serviceWorker.register(workerUrl, { scope: appBase.pathname })
    .then(() => navigator.serviceWorker.ready)
    .then((registration) => {
      const activeWorker = registration.active;
      if (!activeWorker) return;

      const localAssets = performance.getEntriesByType("resource")
        .map((entry) => new URL(entry.name, window.location.href))
        .filter((url) => url.origin === window.location.origin && url.pathname.startsWith(appBase.pathname))
        .map((url) => url.href);
      activeWorker.postMessage({ type: "CACHE_RUNTIME_ASSETS", urls: localAssets });
    })
    .catch((error: unknown) => {
      console.warn("Glamora could not register its offline support.", error);
    });
}
