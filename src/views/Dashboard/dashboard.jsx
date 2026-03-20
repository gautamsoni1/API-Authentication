import { useState, useEffect } from "react";
import { getUserData } from "../../store/api";
import { useNavigate } from "react-router-dom";
import "./dashboard.css";

const Dashboard = () => {
  const [users, setUsers] = useState([]); 
  const [message, setMessage] = useState("");  
  const [currentUserRole, setCurrentUserRole] = useState("");  
  const navigate = useNavigate(); 

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      setCurrentUserRole(payload.role);  
    } catch {
      console.error("Invalid token");
    }
  }, [navigate]);

  const handleAllUsers = async () => {
    const data = await getUserData();
    if (data.users) {
      setUsers(data.users);  
      setMessage(data.message || "");
    } else {
      setMessage(data.message || "Failed to fetch users.");
    }
  };

  return (
    <div className="main">
      <h1>Dashboard</h1>

      <button onClick={() => navigate("/me")}>My Profile</button>
      <button onClick={() => {
        localStorage.clear();
        navigate("/login");
      }}>Logout</button>

      {currentUserRole === "admin" && (
        <button onClick={handleAllUsers}>Get All Users</button>
      )}

      <p>{message}</p>

      {users.length > 0 && (
        <div className="card-container">
          <h2>All Users (Admin)</h2>

          <div className="cards">
            {users.map((user) => (
              <div key={user._id} className="card">
                <img
                  src={user.profilePhoto || "default-profile-photo.jpg"} 
                  alt={`${user.firstName} ${user.lastName}`}
                  className="card-img"
                />
                <div className="card-content">
                  <h3>{user.firstName} {user.lastName}</h3>
                  <p><strong>Email:</strong> {user.email}</p>
                  <p><strong>Company:</strong> {user.companyName}</p>
                  <p><strong>Phone:</strong> {user.phone}</p>
                  <p><strong>Role:</strong> {user.role}</p>
                </div>
              </div>
            ))}
          </div>

          <button onClick={() => setUsers([])}>Home</button>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
