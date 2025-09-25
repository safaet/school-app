import { useState, useEffect } from "react";
import API from "../api";

function Profile() {
  const [user, setUser] = useState(null);
  const [editMode, setEditMode] = useState(false);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  // Load profile
  useEffect(() => {
    API.get("profile/")
      .then((res) => {
        setUser(res.data);
        setUsername(res.data.username);
        setEmail(res.data.email);
        setFirstName(res.data.first_name || "");
        setLastName(res.data.last_name || "");
      })
      .catch(() => alert("Please login first!"));
  }, []);

  // Save changes
  const handleSave = async () => {
    try {
      const res = await API.put("profile/", {
        username,
        email,
        first_name: firstName,
        last_name: lastName,
      });
      setUser(res.data);
      setEditMode(false);
      alert("Profile updated successfully!");
    } catch (err) {
      alert("Update failed: " + (err.response?.data?.detail || "Unknown error"));
    }
  };

  if (!user) return <p>Loading profile...</p>;

  return (
    <div>
      <h2>Profile</h2>
      {editMode ? (
        <div>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Username"
          /><br/>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
          /><br/>
          <input
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="First Name"
          /><br/>
          <input
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Last Name"
          /><br/>
          <button onClick={handleSave}>Save</button>
          <button onClick={() => setEditMode(false)}>Cancel</button>
        </div>
      ) : (
        <div>
          <p><b>Username:</b> {user.username}</p>
          <p><b>Email:</b> {user.email}</p>
          <p><b>First Name:</b> {user.first_name}</p>
          <p><b>Last Name:</b> {user.last_name}</p>
          <button onClick={() => setEditMode(true)}>Edit</button>
        </div>
      )}
    </div>
  );
}

export default Profile;

<button
  onClick={() => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    window.location.href = "/login";
  }}
>
  Logout
</button>
