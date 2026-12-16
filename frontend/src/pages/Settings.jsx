import { useTheme } from "../context/ThemeContext";
import {
  LayoutDashboard,
  BriefcaseBusiness,
  Settings as SettingsIcon,
  Sun,
  Moon,
  ArrowLeft
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function Settings() {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <BriefcaseBusiness size={21} />
          </div>
          <span>ApplyTrack</span>
        </div>

        <div className="sidebar-section">
          <p className="section-label">MENU</p>

          <Link to="/dashboard" className="nav-item">
            <LayoutDashboard size={19} />
            Dashboard
          </Link>

          <Link to="/applications" className="nav-item">
            <BriefcaseBusiness size={19} />
            Applications
          </Link>
        </div>

        <div className="sidebar-bottom">
          <Link to="/settings" className="nav-item active">
            <SettingsIcon size={19} />
            Settings
          </Link>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">

  <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>

    <button
      type="button"
      onClick={() => navigate("/dashboard")}
      title="Back to Dashboard"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "38px",
        height: "38px",
        borderRadius: "8px",
        border: "1px solid var(--border-color)",
        background: "var(--surface)",
        color: "var(--text-primary)",
        cursor: "pointer"
      }}
    >
      <ArrowLeft size={19} />
    </button>

    <div>
      <p className="breadcrumb">Pages / Settings</p>
      <h2>Settings</h2>
    </div>

  </div>

</header>

        <div className="dashboard-content">
          <section className="welcome-section">
            <div>
              <h1>Application Settings</h1>
              <p>Customize your ApplyTrack experience.</p>
            </div>
          </section>

          {/* Appearance Settings */}

          <section className="applications-section">
            <div className="section-header">
              <div>
                <h2>Appearance</h2>
                <p>Customize how ApplyTrack looks.</p>
              </div>
            </div>

            <div className="settings-option">
              <div>
                <h3>Theme</h3>
                <p>Choose between light and dark mode.</p>
              </div>

              <button
                className="settings-theme-button"
                onClick={toggleTheme}
                type="button"
              >
                {theme === "light" ? (
                  <>
                    <Moon size={18} />
                    Dark Mode
                  </>
                ) : (
                  <>
                    <Sun size={18} />
                    Light Mode
                  </>
                )}
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default Settings;