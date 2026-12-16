import { Link, useNavigate } from "react-router-dom";
import { BriefcaseBusiness, Mail, Lock, User } from "lucide-react";
import { useState } from "react";
import "./Auth.css";
import { useApplications } from "../context/ApplicationContext";

function Auth({ mode }) {
  const isLogin = mode === "login";
  const navigate = useNavigate();
  const { fetchApplications } = useApplications();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    try{
      const url=isLogin?
      "https://applytrack-backend-04fn.onrender.com/api/v1/users/login": "https://applytrack-backend-04fn.onrender.com/api/v1/users/register";
    const response=await fetch(url,
    {
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify(
        isLogin?{
        email:formData.email,
        password:formData.password
      }:{
        username:formData.username,
        email:formData.email,
        password:formData.password
      })
    });
    const data=await response.json()
    if(!response.ok){
      alert(data.message);
      return
    }
    if(isLogin){
    localStorage.setItem("token",data.token);
    await fetchApplications();
    navigate("/dashboard");
    }else{
      alert(data.message);
      navigate("/login");
    }
  }catch(error){
    console.log("Authentication error:",error);
  }
  };

  return (
    <div className="auth-container">

      <div className="auth-brand">
        <div className="auth-logo">
          <BriefcaseBusiness size={23} />
        </div>
        <span>ApplyTrack</span>
      </div>

      <div className="auth-content">

        <div className="auth-card">

          <div className="auth-heading">
            <h1>{isLogin ? "Welcome back" : "Create your account"}</h1>

            <p>
              {isLogin
                ? "Sign in to continue managing your applications."
                : "Start organising your job application journey."}
            </p>
          </div>

          <form onSubmit={handleSubmit}>

            {!isLogin && (
              <div className="form-group">
                <label>Username</label>

                <div className="input-wrapper">
                  <User size={18} />
                  <input
                    type="text"
                    name="username"
                    placeholder="Enter your username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            )}

            <div className="form-group">
              <label>Email Address</label>

              <div className="input-wrapper">
                <Mail size={18} />
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Password</label>

              <div className="input-wrapper">
                <Lock size={18} />
                <input
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {isLogin && (
              <div className="auth-options">
                <label className="remember-option">
                  <input type="checkbox" />
                  Remember me
                </label>
              </div>
            )}

            <button type="submit" className="auth-button">
              {isLogin ? "Sign In" : "Create Account"}
            </button>

          </form>

          <div className="auth-switch">
            {isLogin ? (
              <>
                Don't have an account?
                <Link to="/register"> Create account</Link>
              </>
            ) : (
              <>
                Already have an account?
                <Link to="/login"> Sign in</Link>
              </>
            )}
          </div>

        </div>

      </div>

      <footer className="auth-footer">
        © 2026 ApplyTrack. All rights reserved.
      </footer>

    </div>
  );
}

export default Auth;