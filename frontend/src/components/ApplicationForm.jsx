import { useState } from "react";
import { X } from "lucide-react";
import "./ApplicationForm.css";

function ApplicationForm({ application, onSave, onClose }) {
  const [formData, setFormData] = useState({
    job_title: application?.job_title || "",
    company_name: application?.company_name || "",
    location: application?.location || "",
    application_status: application?.application_status || "applied",
    application_date: application?.application_date || "",
    job_description: application?.job_description || "",
    job_posting_link: application?.job_posting_link || ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="application-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <h2>
              {application ? "Edit Application" : "Add Application"}
            </h2>
            <p>Enter the details of your job application.</p>
          </div>

          <button className="modal-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">

            <div className="application-field">
              <label>Job Title *</label>
              <input
                name="job_title"
                value={formData.job_title}
                onChange={handleChange}
                placeholder="e.g. Backend Developer Intern"
                required
              />
            </div>

            <div className="application-field">
              <label>Company Name *</label>
              <input
                name="company_name"
                value={formData.company_name}
                onChange={handleChange}
                placeholder="e.g. Microsoft"
                required
              />
            </div>

            <div className="application-field">
              <label>Location *</label>
              <input
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g. Bangalore / Remote"
                required
              />
            </div>

            <div className="application-field">
              <label>Application Status *</label>
              <select
                name="application_status"
                value={formData.application_status}
                onChange={handleChange}
                required
              >
                <option value="applied">Applied</option>
                <option value="assessment">Assessment</option>
                <option value="interview">Interview</option>
                <option value="selected">Selected</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>

            <div className="application-field full-width">
              <label>Application Date *</label>
              <input
                type="date"
                name="application_date"
                value={formData.application_date}
                onChange={handleChange}
                max={new Date().toLocaleDateString("en-CA")}
                required
              />
            </div>

            <div className="application-field full-width">
              <label>Job Description *</label>
              <textarea
                name="job_description"
                value={formData.job_description}
                onChange={handleChange}
                placeholder="Enter a brief job description..."
                rows="4"
                required
              />
            </div>

            <div className="application-field full-width">
              <label>Job Posting Link</label>
              <input
                type="url"
                name="job_posting_link"
                value={formData.job_posting_link}
                onChange={handleChange}
                placeholder="https://example.com/job"
              />
            </div>

          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="cancel-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className="save-button">
              {application ? "Save Changes" : "Add Application"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ApplicationForm;