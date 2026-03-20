import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { EyeTwoTone, EyeInvisibleOutlined } from "@ant-design/icons";
import "./component.css";
import { loginUser } from "../../store/api";

const Login = () => {
  const [initialValues, setInitialValues] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = e => {
    const { name, value } = e.target;
    setInitialValues(prev => ({ ...prev, [name]: value }));
  };

  const handleLogin = async e => {
    e.preventDefault();
    const response = await loginUser(initialValues);
    setMessage(response.message);
    setIsError(!response.success);
    if (response.token) {
      localStorage.setItem("token", response.token);
      navigate("/verify-otp");
    }
  };

  return (
    <form onSubmit={handleLogin} className="login-form" autoComplete="off">
      <h1>Login</h1>

      <input className="login-lable"
        type="email"
        name="email"
        placeholder="Email"
        autoComplete="new-email"
        value={initialValues.email}
        onChange={handleInputChange}
        required
      />

      <div className="login-lable">
        <input
          type={showPass ? "text" : "password"}
          name="password"
          placeholder="Password"
          autoComplete="new-password"
          value={initialValues.password}
          onChange={handleInputChange}
          required
        />
        <div
          className="password-toggle-icon"
          onClick={() => setShowPass(s => !s)}
        >
          {showPass ? <EyeTwoTone /> : <EyeInvisibleOutlined />}
        </div>
      </div>

      <button type="submit">Login</button>

      {message && (
        <p className={isError ? "error-message" : "success-message"}>{message}</p>
      )}

      <button type="button" onClick={() => navigate("/register")} className="signup-link">
        Sign Up
      </button>
      <button type="button" onClick={() => navigate("/forgot-password")} className="forgotPassword-link">
        Forgot Password
      </button>
    </form>
  );
};

export default Login;
