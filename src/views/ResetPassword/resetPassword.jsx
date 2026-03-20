import React, { useState } from "react";
import { EyeTwoTone, EyeInvisibleOutlined } from "@ant-design/icons";
import { useParams, useNavigate } from "react-router-dom";
import { resetPasswordAPI } from "../../store/api";
import "./resetPassword.css";

export default function ResetPassword() {
  const { token } = useParams();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [showPass1, setShowPass1] = useState(false);
  const [showPass2, setShowPass2] = useState(false);
  const navigate = useNavigate();

  const passwordRegex = /^(?=.*[A-Z])(?=.*[\W_])(?=.*\d).+$/;

  const handleChange = (e, field) => {
    setMessage("");
    setError("");
    field === "password" ? setPassword(e.target.value) : setConfirmPassword(e.target.value);
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (password !== confirmPassword) return setError("Passwords do not match");
    if (!passwordRegex.test(password)) return setError("Password must include uppercase, number & special char.");
    try {
      const data = await resetPasswordAPI(password, token);
      setMessage(data.message || "Password reset successful");
      setPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(err.message || "Failed to reset password");
    }
  };

  return (
    <div className="reset-password-container">
      <form onSubmit={handleSubmit} className="reset-password-form">
        <h2>Reset Your Password</h2>

        <div className="form-group">
          <label>New Password</label>
          <div className="password-container">
            <input
              type={showPass1 ? "text" : "password"}
              placeholder="Enter new password"
              value={password}
              onChange={e => handleChange(e, "password")}
              required
            />
            <div className="password-toggle-icon" onClick={() => setShowPass1(s => !s)}>
              {showPass1 ? <EyeTwoTone /> : <EyeInvisibleOutlined />}
            </div>
          </div>
        </div>

        <div className="form-group">
          <label>Confirm Password</label>
          <div className="password-container">
            <input
              type={showPass2 ? "text" : "password"}
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={e => handleChange(e, "confirmPassword")}
              required
            />
            <div className="password-toggle-icon" onClick={() => setShowPass2(s => !s)}>
              {showPass2 ? <EyeTwoTone /> : <EyeInvisibleOutlined />}
            </div>
          </div>
        </div>

        <button type="submit" className="pass-btn">Reset Password</button>
        <button type="button" onClick={() => navigate('/login')} className="login-link">Go to Login</button>

        {message && <p className="success">{message}</p>}
        {error && <p className="error">{error}</p>}
      </form>
    </div>
  );
}
