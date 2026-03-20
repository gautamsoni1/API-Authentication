import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./views/login/component";
import Signup from "./views/signup/component";
import Dashboard from "./views/Dashboard/dashboard";
import MyProfile from "./views/MyProfile/MyProfile";
import MyProfileForm from "./views/MyProfile/MyProfileForm";
import ForgotPassword from "./views/Password/forgotPassword";
import ResetPassword from "./views/ResetPassword/resetPassword";
import VerifyOtp from "./views/2FA Verification/component";

function Routing() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route path="/register" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/me" element={<MyProfile />} />
        <Route path="/update-profile" element={<MyProfileForm user={{}} />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route path="*" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default Routing;
