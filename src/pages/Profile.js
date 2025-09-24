import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./style/Profile.css";

function Profile() {
  const [user, setUser] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    grade: "",
    parentName: ""
  });
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser(storedUser);
      setFormData({
        name: storedUser.name || "",
        phone: storedUser.phone || "",
        address: storedUser.address || "",
        grade: storedUser.grade || "",
        parentName: storedUser.parentName || ""
      });
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = () => {
    const updatedUser = { ...user, ...formData };
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setUser(updatedUser);
    setEditMode(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (!user) return (
    <div className="profile-container">
      <div className="profile-header">
        <p>Please login first!</p>
      </div>
    </div>
  );

  const getInitials = (name) => {
    return name
      ? name
          .split(" ")
          .map(word => word[0])
          .join("")
          .toUpperCase()
      : "U";
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <button className="logout-button" onClick={handleLogout}>
          Logout
        </button>
        <div className="profile-picture">
          {getInitials(user.name)}
        </div>
        <h2 className="profile-name">{user.name || "Update Your Name"}</h2>
        <p className="profile-email">{user.email}</p>
        <div className="profile-actions">
          {editMode ? (
            <button className="save-button" onClick={handleSave}>
              Save Changes
            </button>
          ) : (
            <button className="edit-button" onClick={() => setEditMode(true)}>
              Edit Profile
            </button>
          )}
        </div>
      </div>

      <div className="profile-details">
        <div className="profile-section">
          <h3>Personal Information</h3>
          {editMode ? (
            <>
              <div className="profile-form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                />
              </div>
              <div className="profile-form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                />
              </div>
              <div className="profile-form-group">
                <label htmlFor="address">Address</label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter your address"
                />
              </div>
            </>
          ) : (
            <>
              <p><strong>Full Name:</strong> {user.name || <span className="not-set">Not set</span>}</p>
              <p><strong>Phone:</strong> {user.phone || <span className="not-set">Not set</span>}</p>
              <p><strong>Address:</strong> {user.address || <span className="not-set">Not set</span>}</p>
            </>
          )}
        </div>

        <div className="profile-section">
          <h3>Academic Information</h3>
          {editMode ? (
            <>
              <div className="profile-form-group">
                <label htmlFor="grade">Grade/Class</label>
                <input
                  type="text"
                  id="grade"
                  name="grade"
                  value={formData.grade}
                  onChange={handleChange}
                  placeholder="Enter your grade/class"
                />
              </div>
              <div className="profile-form-group">
                <label htmlFor="parentName">Parent/Guardian Name</label>
                <input
                  type="text"
                  id="parentName"
                  name="parentName"
                  value={formData.parentName}
                  onChange={handleChange}
                  placeholder="Enter parent/guardian name"
                />
              </div>
            </>
          ) : (
            <>
              <p><strong>Grade/Class:</strong> {user.grade || <span className="not-set">Not set</span>}</p>
              <p><strong>Parent/Guardian:</strong> {user.parentName || <span className="not-set">Not set</span>}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
export default Profile;
