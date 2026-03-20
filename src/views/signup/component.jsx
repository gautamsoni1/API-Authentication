import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { SignUp } from "../../store/api";
import "./signup.css";

const SignupForm = () => {
  const [initialValues, setInitialValues] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    companyName: "",
    phone: ""
  });

  const [message, setMessage] = useState("");    
  const [isError, setIsError] = useState(false);  
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setInitialValues((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isValidPhone = (phone) => /^[0-9]{10}$/.test(phone);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { firstName, lastName, email, password, companyName, phone } = initialValues;

    if (!firstName || !lastName || !email || !password || !companyName || !phone) {
      setMessage("Please fill in all fields.");
      setIsError(true);
      return;
    }

    if (!isValidEmail(email)) {
      setMessage("Please enter a valid email address.");
      setIsError(true);
      return;
    }

    if (!isValidPhone(phone)) {
      setMessage("Please enter a valid 10-digit phone number.");
      setIsError(true);
      return;
    }

    try {
      const data = await SignUp(initialValues);
      console.log("Signup Response:", data);

      if (data.success) {
        setMessage("Signup successful! Redirecting to login...");
        setIsError(false);
        setInitialValues({
          firstName: "",
          lastName: "",
          email: "",
          password: "",
          companyName: "",
          phone: ""
        });
        setTimeout(() => navigate("/login"));
      } else {
        setMessage(data.message || "Signup failed. Try again.");
        setIsError(true);
      }
    } catch (err) {
      setMessage("Error during signup. Try again later.");
      setIsError(true);
    }
  };

  return (
    <div className="signup-container">
      <form onSubmit={handleSubmit} className="signup-form" autoComplete="off">
        <h1>Sign Up</h1>

        <div className="input-group">
          <input
            name="firstName"
            placeholder="First Name"
            onChange={handleInputChange}
            value={initialValues.firstName}
            autoComplete="new-firstName"
            required
          />
        </div>

        <div className="input-group">
          <input
            name="lastName"
            placeholder="Last Name"
            onChange={handleInputChange}
            value={initialValues.lastName}
            autoComplete="new-lastName"
            required
          />
        </div>

        <div className="input-group">
          <input
            name="companyName"
            placeholder="Company Name"
            onChange={handleInputChange}
            value={initialValues.companyName}
            autoComplete="new-companyName"
            required
          />
        </div>

        <div className="input-group">
          <input
            name="email"
            type="email"
            placeholder="Email"
            onChange={handleInputChange}
            value={initialValues.email}
            autoComplete="new-email"
            required
          />
        </div>

        <div className="input-group">
          <input
            name="phone"
            type="tel"
            placeholder="Phone"
            onChange={handleInputChange}
            value={initialValues.phone}
            autoComplete="new-phone"
            required
          />
        </div>

        <div className="input-group">
          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleInputChange}
            value={initialValues.password}
            autoComplete="new-password"
            required
          />
        </div>
        <button type="submit">Sign Up</button>
        {message && (
          <p className={isError ? "error-message" : "success-message"}>{message}</p>
        )}
        <p onClick={() => navigate("/login")} className="login-link">
          Already have an account? Login
        </p>
      </form>
    </div>
  );
};

export default SignupForm;
