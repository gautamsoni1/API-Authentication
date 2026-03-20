import React, { useState } from "react";
import { updateprofile } from "../../store/api";
import { useNavigate } from "react-router-dom";
import "./edit-profile.css";
const MyProfileForm = ({ user }) => {
  const [formData, setFormData] = useState(user || {});
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSave = async () => {
    const data = new FormData();

    for (const key in formData) {
      data.append(key, formData[key]);
    }

    if (file) {
      data.append("profilePhoto", file);
    }

    const result = await updateprofile(data);

    if (result.user) {
      setMsg("Profile updated");
      setTimeout(() => navigate("/me"));
    } else {
      setMsg(result.message || "Update failed");
    }
  };

  // const handleCameraClick = () => {
  //   fileInputRef.current.click();
  // };

  
return (
    <div className="edit-profile-container">
      <h2>Edit My Profile</h2>

      {/* <div className="profile-photo-wrapper">
        <img src={preview} alt="Profile" className="profile-pic" />
        <div className="camera-icon" onClick={handleCameraClick}>📷</div>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          capture="environment"
          style={{ display: "none" }}
        />
      </div> */}

      <div className="input-group">
        <label htmlFor="firstName">First Name</label>
        <input 
          id="firstName" 
          name="firstName" 
          value={formData.firstName} 
          onChange={handleChange} 
          placeholder="Enter your first name" 
        />
      </div>

      <div className="input-group">
        <label htmlFor="lastName">Last Name</label>
        <input 
          id="lastName" 
          name="lastName" 
          value={formData.lastName} 
          onChange={handleChange} 
          placeholder="Enter your last name" 
        />
      </div>

      <div className="input-group">
        <label htmlFor="companyName">Company Name</label>
        <input 
          id="companyName" 
          name="companyName" 
          value={formData.companyName} 
          onChange={handleChange} 
          placeholder="Enter your company name" 
        />
      </div>

      <div className="input-group">
        <label htmlFor="phone">Phone</label>
        <input 
          id="phone" 
          name="phone" 
          value={formData.phone} 
          onChange={handleChange} 
          placeholder="Enter your phone number" 
        />
      </div>

      <div className="input-group">
        <label htmlFor="profilePhoto">Profile Photo</label>
        <input 
          id="profilePhoto" 
          type="file" 
          onChange={handleFileChange} 
        />
      </div>

      <button onClick={handleSave}>Save</button>
      <button onClick={() => navigate("/dashboard")}>Back to Dashboard</button>

      {msg && <p className={msg.includes("failed") ? "error-message" : "success-message"}>{msg}</p>}
    </div>
  );
};

export default MyProfileForm;
