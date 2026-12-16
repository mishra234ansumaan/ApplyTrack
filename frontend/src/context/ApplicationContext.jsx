/* eslint-disable react-refresh/only-export-components */

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback
} from "react";

const ApplicationContext = createContext();

export const ApplicationProvider = ({ children }) => {

  // Start with an empty array instead of hardcoded applications
  const [applications, setApplications] = useState([]);

  // Fetch applications from the backend
  const fetchApplications = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setApplications([]);
        return;
      }

      const response = await fetch(
        "https://applytrack-backend-04fn.onrender.com/api/v1/applications",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        console.log(data.message);
        return;
      }

      const formattedApplications = data.applications.map((app) => ({
        id: app._id,
        job: app.job_title,
        company: app.company_name,
        location: app.location,
        date: app.application_date,
        status:
          app.application_status.charAt(0).toUpperCase() +
          app.application_status.slice(1),
        description: app.job_description,
        link: app.job_posting_link
      }));

      setApplications(formattedApplications);

    } catch (error) {
      console.log("Error fetching applications:", error);
    }
  }, []);

  // Automatically fetch applications when the app starts
  useEffect(() => {
  const token = localStorage.getItem("token");

  if (!token) return;

  let ignore = false;

  const loadApplications = async () => {
    try {
      const response = await fetch(
        "https://applytrack-backend-04fn.onrender.com/api/v1/applications",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        console.log(data.message);
        return;
      }

      if (ignore) return;

      const formattedApplications = data.applications.map((app) => ({
        id: app._id,
        job: app.job_title,
        company: app.company_name,
        location: app.location,
        date: app.application_date,
        status:
          app.application_status.charAt(0).toUpperCase() +
          app.application_status.slice(1),
        description: app.job_description,
        link: app.job_posting_link
      }));

      setApplications(formattedApplications);

    } catch (error) {
      if (!ignore) {
        console.log("Error fetching applications:", error);
      }
    }
  };

  loadApplications();

  return () => {
    ignore = true;
  };

}, []);

  return (
    <ApplicationContext.Provider
      value={{
        applications,
        setApplications,
        fetchApplications
      }}
    >
      {children}
    </ApplicationContext.Provider>
  );
};

export const useApplications = () => useContext(ApplicationContext);