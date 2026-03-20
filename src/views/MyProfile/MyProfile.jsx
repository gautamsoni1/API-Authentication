import { useEffect, useState, useRef } from "react";
import { getSelfData } from "../../store/api";
import { useNavigate } from "react-router-dom";
import MyProfileForm from "./MyProfileForm";
import "./edit-profile.css"; 

const MyProfile = () => {
  const [user, setUser] = useState(null);
  const [editing, setEditing] = useState(false);
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();
  const hasFetched = useRef(false);

  useEffect(() => {
    if (hasFetched.current) return;
    hasFetched.current = true;
    (async () => {
      const data = await getSelfData();
      if (data.user) setUser(data.user);
      else setMsg(data.message || "Failed to load profile.");
    })();
  }, []);

  if (!user) return <p className="error-message">{msg}</p>;

  return editing ? (
    <MyProfileForm user={user} />
  ) : (
    <div className="profile-container">
      <h2 className="profile-title">My Profile</h2>

      {user.profilePhoto && (
        <img
          src={user.profilePhoto}
          alt="Profile"
          className="profile-image"
        />
      )}

      <div className="profile-details">
        {["Name", "Email", "Company", "Phone", "Role"].map((label, i) => (
          <p key={label}>
            <strong>{label}:</strong>{" "}
            {user[["firstName", "email", "companyName", "phone", "role"][i]] ||
              user.lastName}
          </p>
        ))}
      </div>

      <div className="profile-buttons">
        <button onClick={() => setEditing(true)}>Edit Profile</button>
        <button onClick={() => navigate("/dashboard")}>
          Back to Dashboard
        </button>
      </div>
    </div>
  );
};

export default MyProfile;
