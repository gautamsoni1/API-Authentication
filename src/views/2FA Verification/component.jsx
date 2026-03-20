import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { verifyOtpAPI, sendOtpAPI } from "../../store/api";
import "./component.css";

const VerifyOtp = () => {
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [timer, setTimer] = useState(0);
  const [otpSent, setOtpSent] = useState(false);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/login");
    }
  }, [token, navigate]);

  useEffect(() => {
    let interval = null;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      },1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleSendOtp = async () => {
    try {
      const response = await sendOtpAPI(token);
      if (response.success) {
        setMessage("OTP sent to your email.");
        setIsError(false);
        setOtpSent(true);
        setTimer(300); 
        setOtp(""); 
      } else {
        setMessage(response.message || "Failed to send OTP.");
        setIsError(true);
      }
    } catch (error) {
      console.error("Send OTP Error:", error);
      setMessage("Error sending OTP.");
      setIsError(true);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (otp.trim().length !== 6) {
      setMessage("Please enter a valid 6-digit OTP.");
      setIsError(true);
      return;
    }

    try {
      const response = await verifyOtpAPI(otp, token);
      if (response.success) {
        setMessage("OTP verified successfully.");
        setIsError(false);
        navigate("/dashboard");
      } else {
        setMessage(response.message || "Invalid OTP.");
        setIsError(true);
      }
    } catch (error) {
      console.error("Verify OTP Error:", error);
      setMessage("Error verifying OTP.");
      setIsError(true);
    }
  };

  const formatTime = (seconds) => {
  const pad = (n) => (n < 10 ? "0" + n : n);
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${pad(m)}:${pad(s)}`;
};


   return (
    <div className="otp-box">
      <h2>Verify OTP</h2>

      {otpSent && (
        <>
          <p className="otp-instruction">Enter the OTP sent to your email.</p>
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            maxLength={6}
            required
          />
        </>
      )}

      <div className="otp-buttons">
        <button onClick={handleSendOtp} disabled={timer > 0}>
          {timer > 0 ? "Wait to Resend" : "Send OTP"}
        </button>
        {otpSent && (
          <button onClick={handleVerifyOtp}>Submit</button>
        )}
      </div>

      {timer > 0 && <p className="timer-text">Time left: {formatTime(timer)}</p>}

      {message && (
        <p className={isError ? "error-message" : "success-message"}>
          {message}
        </p>
      )}
    </div>
  );
};

export default VerifyOtp;
