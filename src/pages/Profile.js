import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import "./style/Profile.css";

function Profile() {
  const [user, setUser] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    first_name: "",
    last_name: "",
  });
  const navigate = useNavigate();

  useEffect(() => {
    API.get("profile/")
      .then((res) => {
        setUser(res.data);
        setFormData({
          username: res.data.username || "",
          email: res.data.email || "",
          first_name: res.data.first_name || "",
          last_name: res.data.last_name || "",
        });
      })
      .catch(() => {
        alert("Please login first!");
        navigate("/login");
      });
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      const res = await API.put("profile/", formData);
      setUser(res.data);
      setEditMode(false);
      alert("Profile updated successfully!");
    } catch (err) {
      alert("Update failed: " + (err.response?.data?.detail || "Unknown error"));
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    navigate("/login");
  };

  if (!user) {
    return <div className="loading">Loading...</div>;
  }

  const getInitials = (name) => {
    return name
      ? name
          .split(" ")
          .map((word) => word[0])
          .join("")
          .toUpperCase()
      : user.username[0].toUpperCase();
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-picture">
            {getInitials(user.first_name || user.username)}
          </div>
          <div className="profile-info">
            <h2>{`${user.first_name || ""} ${user.last_name || ""}`.trim() || "Update Your Name"}</h2>
            <p>{user.email}</p>
          </div>
          <button className="logout-button" onClick={handleLogout}>Logout</button>
        </div>

        <div className="profile-body">
          {editMode ? (
            <div className="edit-form">
              <div className="form-group">
                <label>Username</label>
                <input type="text" name="username" value={formData.username} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>First Name</label>
                <input type="text" name="first_name" value={formData.first_name} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <input type="text" name="last_name" value={formData.last_name} onChange={handleChange} />
              </div>
              <div className="form-actions">
                <button onClick={handleSave}>Save</button>
                <button onClick={() => setEditMode(false)}>Cancel</button>
              </div>
            </div>
          ) : (
            <div className="display-info">
              <div className="info-item">
                <strong>Username:</strong><span>{user.username}</span>
              </div>
              <div className="info-item">
                <strong>Email:</strong><span>{user.email}</span>
              </div>
              <div className="info-item">
                <strong>First Name:</strong><span>{user.first_name || "Not set"}</span>
              </div>
              <div className="info-item">
                <strong>Last Name:</strong><span>{user.last_name || "Not set"}</span>
              </div>
              <div className="form-actions">
                <button onClick={() => setEditMode(true)}>Edit Profile</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;