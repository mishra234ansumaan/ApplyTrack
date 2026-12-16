import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  BriefcaseBusiness,
  Settings,
  LogOut,
  Plus,
  Search,
  Pencil,
  Trash2,
  Filter,
  Menu,
  X,
  Sun,
  Moon
} from "lucide-react";

import { useApplications } from "../context/ApplicationContext";
import ApplicationForm from "../components/ApplicationForm";
import { useTheme } from "../context/ThemeContext";
import ProfilePanel from "../components/ProfilePanel";
import "../App.css";
import "./Applications.css";

const formatDate = (date) => {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric"
  });
};

function Applications() {

  const navigate = useNavigate();

  const { applications, fetchApplications, setApplications } = useApplications();
  const { theme, toggleTheme } = useTheme();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("newest");

  const [menuOpen, setMenuOpen] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [selectedApplication, setSelectedApplication] = useState(null);

  const [profileOpen, setProfileOpen] = useState(false);
  const [username, setUsername] = useState("");

  // Fetch User Profile

  useEffect(() => {

    const fetchProfile = async () => {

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
        console.log("Error fetching profile:", error);
      }

    };

    fetchProfile();

  }, []);

  const avatarLetter = username
    ? username.charAt(0).toUpperCase()
    : "A";


  // Logout

  const handleLogout = () => {

    localStorage.removeItem("token");

    setApplications([]);

    navigate("/login", { replace: true });

  };


  // Search, Filter and Sort

  const filteredApplications = applications

    .filter((app) => {

      const matchesSearch =
        app.job.toLowerCase().includes(search.toLowerCase()) ||
        app.company.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || app.status === statusFilter;

      return matchesSearch && matchesStatus;

    })

    .sort((a, b) => {

      return sortOrder === "newest"
        ? new Date(b.date) - new Date(a.date)
        : new Date(a.date) - new Date(b.date);

    });


  // Add or Update Application

  const handleSave = async (formData) => {

    if (selectedApplication) {

      // EDIT APPLICATION

      try {

        const token = localStorage.getItem("token");

        const response = await fetch(
          `https://applytrack-backend-04fn.onrender.com/api/v1/applications/${selectedApplication.id}`,
          {
            method: "PUT",

            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`
            },

            body: JSON.stringify(formData)
          }
        );

        const data = await response.json();

        if (!response.ok) {
          alert(data.message);
          return;
        }

        await fetchApplications();

        alert("Application updated successfully!");

      } catch (error) {

        console.log("Error updating application:", error);
        alert("Something went wrong while updating the application.");
        return;

      }

    } else {

      // CREATE APPLICATION

      try {

        const token = localStorage.getItem("token");

        const response = await fetch(
          "https://applytrack-backend-04fn.onrender.com/api/v1/applications",
          {
            method: "POST",

            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`
            },

            body: JSON.stringify(formData)
          }
        );

        const data = await response.json();

        if (!response.ok) {
          alert(data.message);
          return;
        }

        await fetchApplications();

        alert("Application added successfully!");

      } catch (error) {

        console.log("Error adding application:", error);
        alert("Something went wrong while adding the application.");
        return;

      }

    }

    setShowForm(false);
    setSelectedApplication(null);

  };


  // Edit Application

  const handleEdit = (app) => {

    setSelectedApplication({

      ...app,

      job_title: app.job,
      company_name: app.company,
      application_date: app.date,
      application_status: app.status.toLowerCase(),

      job_description: app.description || "",
      job_posting_link: app.link || ""

    });

    setShowForm(true);

  };


  // Delete Application

  const handleDelete = async (id) => {

    const confirmed = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (confirmed) {

      try {

        const token = localStorage.getItem("token");

        const response = await fetch(
          `https://applytrack-backend-04fn.onrender.com/api/v1/applications/${id}`,
          {
            method: "DELETE",

            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok) {
          alert(data.message);
          return;
        }

        await fetchApplications();

        alert("Application deleted successfully!");

      } catch (error) {

        console.log("Error deleting application:", error);
        alert("Something went wrong while deleting the application.");

      }

    }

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
            className="close-menu"
            onClick={() => setMenuOpen(false)}
          >
            <X size={20} />
          </button>

        </div>


        <div className="sidebar-section">

          <p className="section-label">MENU</p>

          <Link
            to="/dashboard"
            className="nav-item"
            onClick={() => setMenuOpen(false)}
          >
            <LayoutDashboard size={19} />
            Dashboard
          </Link>

          <Link
            to="/applications"
            className="nav-item active"
            onClick={() => setMenuOpen(false)}
          >
            <BriefcaseBusiness size={19} />
            Applications
          </Link>

        </div>


        <div className="sidebar-bottom">

          <Link
            to="/settings"
            className="nav-item"
          >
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


      {/* Mobile Overlay */}

      {menuOpen && (

        <div
          className="overlay"
          onClick={() => setMenuOpen(false)}
        />

      )}


      {/* Main Content */}

      <main className="main-content">

        {/* Topbar */}

        <header className="topbar">

          <button
            className="menu-button"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={22} />
          </button>

          <div>

            <p className="breadcrumb">
              Pages / Applications
            </p>

            <h2>Applications</h2>

          </div>

          <div className="topbar-right">

            <button
              className="theme-toggle"
              onClick={toggleTheme}
              title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            >
              {theme === "light" ? <Moon size={19} /> : <Sun size={19} />}
            </button>

            <button
              type="button"
              className="top-avatar"
              onClick={() => setProfileOpen(true)}
              title="View profile"
            >
              {avatarLetter}
            </button>

          </div>

        </header>


        <div className="applications-main">

          {/* Applications Heading */}

          <header className="applications-header">

            <div className="applications-heading">

              <h1>My Applications</h1>

              <p>
                Manage and track all your job applications.
              </p>

            </div>

            <button
              className="applications-add-btn"
              onClick={() => {
                setSelectedApplication(null);
                setShowForm(true);
              }}
            >
              <Plus size={18} />
              Add Application
            </button>

          </header>


          {/* Applications Content */}

          <section className="applications-content">

            {/* Search, Filter and Sort */}

            <div className="applications-toolbar">

              <div className="applications-search">

                <Search size={18} />

                <input
                  type="text"
                  placeholder="Search by job or company..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />

              </div>


              <div className="applications-filters">

                <div className="filter-item">

                  <Filter size={17} />

                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                  >
                    <option value="All">All Status</option>
                    <option value="Applied">Applied</option>
                    <option value="Assessment">Assessment</option>
                    <option value="Interview">Interview</option>
                    <option value="Selected">Selected</option>
                    <option value="Rejected">Rejected</option>
                  </select>

                </div>


                <select
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                </select>

              </div>

            </div>


            {/* Applications Table */}

            <div className="applications-table-wrapper">

              <table className="applications-table">

                <thead>

                  <tr>
                    <th>Job Position</th>
                    <th>Company</th>
                    <th>Location</th>
                    <th>Applied Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>

                </thead>


                <tbody>

                  {filteredApplications.length > 0 ? (

                    filteredApplications.map((app) => (

                      <tr key={app.id}>

                        <td className="application-job">
                          {app.job}
                        </td>

                        <td>{app.company}</td>

                        <td>{app.location}</td>

                        <td>{formatDate(app.date)}</td>

                        <td>

                          <span
                            className={`application-status ${app.status.toLowerCase()}`}
                          >
                            {app.status}
                          </span>

                        </td>

                        <td>

                          <div className="application-actions">

                            <button
                              onClick={() => handleEdit(app)}
                              title="Edit application"
                            >
                              <Pencil size={16} />
                            </button>

                            <button
                              onClick={() => handleDelete(app.id)}
                              title="Delete application"
                            >
                              <Trash2 size={16} />
                            </button>

                          </div>

                        </td>

                      </tr>

                    ))

                  ) : (

                    <tr>

                      <td colSpan="6" className="applications-empty">
                        No applications found.
                      </td>

                    </tr>

                  )}

                </tbody>

              </table>

            </div>


            {/* Applications Count */}

            <div className="applications-count">

              Showing {filteredApplications.length} of {applications.length} applications

            </div>

          </section>

        </div>


        {/* Add / Edit Application Form */}

        {showForm && (

          <ApplicationForm
            application={selectedApplication}
            onSave={handleSave}
            onClose={() => {
              setShowForm(false);
              setSelectedApplication(null);
            }}
          />

        )}

      </main>


      {/* Profile Panel */}

      <ProfilePanel
        isOpen={profileOpen}
        onClose={() => setProfileOpen(false)}
      />

    </div>

  );

}

export default Applications;