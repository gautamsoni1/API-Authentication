import { useState } from "react";
import { useNavigate } from "react-router-dom";
import './forgotPassword.css'; // Importing the CSS styles

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("https://versal-backend-delta.vercel.app/api/forgot-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      if (res.ok) {
        const data = await res.json();

        if (data.message === "Password reset link sent successfully to your email.") {
          setMessage("Password reset link sent to your email.");
          setMessageType("success");
          setTimeout(() => navigate("/login"));
        } else {
          setMessage(data.message || "Something went wrong.");
          setMessageType("error");
        }
      } else {
        const errorData = await res.json();
        throw new Error(errorData.message || "Server error");
      }
    } catch (error) {
      console.error(error);
      setMessage("Server error. Please try again.");
      setMessageType("error");
    }
  };

  return (
    <div className="forgot-password-container">
      <div className="forgot-password-form">
        <h2>Forgot Password</h2>

        {message && (
          <div className={`message-container ${messageType === 'success' ? 'success-message' : 'error-message'}`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              className="form-control rounded-0"
              autoComplete="off"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary w-100">
            Send Reset Link
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
