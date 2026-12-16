import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import {
  LayoutDashboard,
  BriefcaseBusiness,
  Settings,
  LogOut,
  Search,
  Bell,
  MapPin,
  CalendarDays,
  ChevronDown,
  Menu,
  X,
  Sun,
  Moon
} from "lucide-react";

import { useApplications } from "../context/ApplicationContext";
import { useTheme } from "../context/ThemeContext";
import ProfilePanel from "../components/ProfilePanel";

import "../App.css";

function Dashboard() {
  const navigate = useNavigate();

  const { applications, setApplications } = useApplications();
  const { theme, toggleTheme } = useTheme();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const [username, setUsername] = useState("");

  // Fetch username for profile avatars
  useEffect(() => {
    const fetchUsername = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "https://applytrack-backend-04fn.onrender.com/api/v1/users/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (response.ok) {
          setUsername(data.user.username);
        }

      } catch (error) {
        console.error("Error fetching username:", error);
      }
    };

    fetchUsername();
  }, []);

  // First letter of username
  const avatarLetter = username
    ? username.charAt(0).toUpperCase()
    : "A";

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    setApplications([]);
    navigate("/login", { replace: true });
  };

  // Search and Filter
  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      app.job.toLowerCase().includes(search.toLowerCase()) ||
      app.company.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || app.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Dashboard Statistics
  const stats = [
    {
      title: "Total Applications",
      value: applications.length,
      color: "blue",
      icon: BriefcaseBusiness
    },
    {
      title: "Applied",
      value: applications.filter((a) => a.status === "Applied").length,
      color: "purple",
      icon: CalendarDays
    },
    {
      title: "Interviews",
      value: applications.filter((a) => a.status === "Interview").length,
      color: "orange",
      icon: Bell
    },
    {
      title: "Selected",
      value: applications.filter((a) => a.status === "Selected").length,
      color: "green",
      icon: BriefcaseBusiness
    }
  ];

  // Format Application Date
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric"
    });
  };

  return (
    <div className="app-container">

      {/* Sidebar */}

      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>

        <div className="brand">

          <div className="brand-icon">
            <BriefcaseBusiness size={21} />
          </div>

          <span>ApplyTrack</span>

          <button
            type="button"
            className="close-menu"
            onClick={() => setMenuOpen(false)}
          >
            <X size={20} />
          </button>

        </div>

        <div className="sidebar-section">

          <p className="section-label">MENU</p>

          <Link to="/dashboard" className="nav-item active">
            <LayoutDashboard size={19} />
            Dashboard
          </Link>

          <Link to="/applications" className="nav-item">
            <BriefcaseBusiness size={19} />
            Applications
          </Link>

        </div>

        <div className="sidebar-bottom">

          <Link to="/settings" className="nav-item">
            <Settings size={19} />
            Settings
          </Link>

          <button
            type="button"
            className="nav-item logout"
            onClick={handleLogout}
          >
            <LogOut size={19} />
            Logout
          </button>

        </div>

      </aside>

      {menuOpen && (
        <div
          className="overlay"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* Main Content */}

      <main className="main-content">

        {/* Header */}

        <header className="topbar">

          <button
            type="button"
            className="menu-button"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={22} />
          </button>

          <div>

            <p className="breadcrumb">
              Pages / Dashboard
            </p>

            <h2>Dashboard</h2>

          </div>

          <div className="topbar-right">

            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              title={
                theme === "light"
                  ? "Switch to dark mode"
                  : "Switch to light mode"
              }
            >
              {theme === "light"
                ? <Moon size={19} />
                : <Sun size={19} />
              }
            </button>

            <div className="date-display">
              <CalendarDays size={17} />
              December 2026
            </div>

            {/* Top-right Profile Button */}

            <button
              type="button"
              className="top-avatar"
              onClick={() => setProfileOpen(true)}
              title="View Profile"
            >
              {avatarLetter}
            </button>

          </div>

        </header>

        <div className="dashboard-content">

          {/* Welcome Section */}

          <section className="welcome-section">

            <div>

              <h1>Welcome back!</h1>

              <p>
                Here's an overview of your job application journey.
              </p>

            </div>

          </section>

          {/* Statistics */}

          <section className="stats-grid">

            {stats.map((stat) => {

              const Icon = stat.icon;

              return (
                <div className="stat-card" key={stat.title}>

                  <div className={`stat-icon ${stat.color}`}>
                    <Icon size={21} />
                  </div>

                  <div>

                    <p>{stat.title}</p>

                    <h2>{stat.value}</h2>

                  </div>

                </div>
              );

            })}

          </section>

          {/* Applications Section */}

          <section
            className="applications-section"
            id="applications"
          >

            <div className="section-header">

              <div>

                <h2>Recent Applications</h2>

                <p>
                  Keep track of your latest job applications.
                </p>

              </div>

              <Link to="/applications" className="secondary-button">
                View All
              </Link>

            </div>

            {/* Search and Filter */}

            <div className="table-toolbar">

              <div className="search-box">

                <Search size={18} />

                <input
                  type="text"
                  placeholder="Search company or job title..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />

              </div>

              <div className="filter-box">

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >

                  <option value="All">All Statuses</option>
                  <option value="Applied">Applied</option>
                  <option value="Assessment">Assessment</option>
                  <option value="Interview">Interview</option>
                  <option value="Selected">Selected</option>
                  <option value="Rejected">Rejected</option>

                </select>

                <ChevronDown size={16} />

              </div>

            </div>

            {/* Applications Table */}

            <div className="table-wrapper">

              <table>

                <thead>

                  <tr>
                    <th>JOB POSITION</th>
                    <th>COMPANY</th>
                    <th>LOCATION</th>
                    <th>APPLIED DATE</th>
                    <th>STATUS</th>
                  </tr>

                </thead>

                <tbody>

                  {filteredApplications.map((app) => (

                    <tr key={app.id}>

                      <td className="job-title">
                        {app.job}
                      </td>

                      <td>{app.company}</td>

                      <td>
                        <span className="location-cell">
                          <MapPin size={14} />
                          {app.location}
                        </span>
                      </td>

                      <td>{formatDate(app.date)}</td>

                      <td>
                        <span
                          className={`status-badge ${app.status.toLowerCase()}`}
                        >
                          {app.status}
                        </span>
                      </td>

                    </tr>

                  ))}

                  {filteredApplications.length === 0 && (

                    <tr>
                      <td colSpan="5" className="empty-state">
                        No applications found.
                      </td>
                    </tr>

                  )}

                </tbody>

              </table>

            </div>

            <div className="table-footer">
              Showing {filteredApplications.length} of {applications.length} applications
            </div>

          </section>

          {/* Footer */}

          <footer className="footer">
            © 2026 ApplyTrack. Built to organize your career journey.
          </footer>

        </div>

      </main>

      {/* Account Profile Panel */}

      <ProfilePanel
        isOpen={profileOpen}
        onClose={() => setProfileOpen(false)}
      />

    </div>
  );
}

export default Dashboard;