import { useEffect, useState } from "react";
import { X, UserRound, Mail, CalendarDays } from "lucide-react";

function ProfilePanel({ isOpen, onClose }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;

    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError("");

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

        if (!response.ok) {
          throw new Error(data.message);
        }

        setUser(data.user);

      } catch (error) {
        setError(error.message || "Unable to load profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();

  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="profile-overlay" onClick={onClose}>
      <div
        className="profile-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="profile-header">
          <h2>Account Profile</h2>

          <button type="button" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {loading && <p>Loading profile...</p>}

        {error && <p>{error}</p>}

        {user && !loading && (
          <div className="profile-details">

            <div className="profile-avatar">
              {user.username.charAt(0).toUpperCase()}
            </div>

            <h3>{user.username}</h3>
            <p>ApplyTrack Member</p>

            <div className="profile-info">
              <div>
                <UserRound size={18} />
                <span>{user.username}</span>
              </div>

              <div>
                <Mail size={18} />
                <span>{user.email}</span>
              </div>

              <div>
                <CalendarDays size={18} />
                <span>
                  Joined {new Date(user.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}

export default ProfilePanel;