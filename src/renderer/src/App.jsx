import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import TitleBar from "./components/Titlebar";
import Nav from "./components/Nav";
import "./app.css";
import { ToastContainer, Slide } from "react-toastify";
import FirstTime from "./components/FirstTime";
import UpdateManager from "./components/UpdateManager";

function App() {
  const [theme, setTheme] = useState(localStorage.getItem("theme"));

  useEffect(() => {
    const applyTheme = (theme) => {
      document.body.classList.remove("light", "purple", "dark", "gray", "classic");
      if (theme === "system" || !theme) {
        const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
        document.body.classList.add(systemTheme);
        document.body.setAttribute("data-theme", systemTheme);
      } else {
        document.body.classList.add(theme);
        document.body.setAttribute("data-theme", theme);
      }
    };

    const currentTheme = localStorage.getItem("theme") || "system";
    setTheme(currentTheme);
    applyTheme(currentTheme);

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleSystemThemeChange = () => {
      if (currentTheme === "system") applyTheme("system");
    };

    mediaQuery.addEventListener("change", handleSystemThemeChange);

    if (localStorage.getItem("posthogDisabled") === "true") {
      document.body.classList.add("ph-no-capture");
    } else {
      document.body.classList.remove("ph-no-capture");
    }

    return () => mediaQuery.removeEventListener("change", handleSystemThemeChange);
  }, []);

  // Placeholder pages (instead of imports)
  const Placeholder = ({ name }) => (
    <div className="text-center mt-20 text-xl opacity-70">
      <p>{name} Page Placeholder</p>
    </div>
  );

  return (
    <div className="flex flex-col h-screen bg-sparkle-bg text-sparkle-text overflow-hidden">
      <FirstTime />
      <TitleBar />
      <Nav />

      <div className="flex flex-1 pt-[50px] relative">
        <main className="flex-1 ml-52 p-6">
          <Routes>
            <Route path="/" element={<Placeholder name="Home" />} />
            <Route path="/tweaks" element={<Placeholder name="Tweaks" />} />
            <Route path="/clean" element={<Placeholder name="Clean" />} />
            <Route path="/backup" element={<Placeholder name="Backup" />} />
            <Route path="/utilities" element={<Placeholder name="Utilities" />} />
            <Route path="/dns" element={<Placeholder name="DNS" />} />
            <Route path="/apps" element={<Placeholder name="Apps" />} />
            <Route path="/settings" element={<Placeholder name="Settings" />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>

      <UpdateManager />

      <ToastContainer
        stacked
        limit={5}
        position="bottom-right"
        theme="dark"
        transition={Slide}
        hideProgressBar
        pauseOnFocusLoss={false}
      />
    </div>
  );
}

export default App;
