import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./style/Register.css";
import API from "../api";
import axios from "axios";

function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [role, setRole] = useState("student");
  const navigate = useNavigate();



  const handleRegister = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("username", username);
    formData.append("email", email);
    formData.append("password", password);
    formData.append("first_name", firstName);
    formData.append("last_name", lastName);
    formData.append("role", role);

    try {
      // await axios.post("http://127.0.0.1:8000/api/register/", { username, email, password, first_name: firstName, last_name: lastName },
      //   {headers: { 'Content-Type': 'application/json' }}
      // );
      await axios.post("http://127.0.0.1:8000/api/register/", formData,
        {headers: { 'Content-Type': 'multipart/form-data' }}
      );
      navigate("/login");
      
    } catch (err) {
      console.error("Registration error:", err);
      
      // Show specific error message if available
      if (err.response?.data?.message) {
        alert(`Registration failed: ${err.response.data.message}`);
      } else if (err.response?.data?.error) {
        
        alert(`Registration failed: ${err.response.data.error}`);
      } else if (err.response?.status === 400) {
        alert("Registration failed: Invalid data provided");
      } else if (err.response?.status === 409) {
        alert("Registration failed: Username or email already exists");
      } else if (err.message === "Network Error") {
        alert("Registration failed: Cannot connect to server. Make sure the backend is running.");
      } else {
        alert(`Registration failed: ${err.message || "Unknown error"}`);
      }
    }
  };

  return (
    <div className="register-container">
 <form className="register-form" onSubmit={handleRegister}>
  <h2>Create Account</h2>

  <div className="role-selector">
    <input
      type="radio"
      id="student"
      name="role"
      value="student"
      checked={role === "student"}
      onChange={(e) => setRole(e.target.value)}
    />
    <label htmlFor="student">Student</label>

    <input
      type="radio"
      id="teacher"
      name="role"
      value="teacher"
      checked={role === "teacher"}
      onChange={(e) => setRole(e.target.value)}
    />
    <label htmlFor="teacher">Teacher</label>

    <input
      type="radio"
      id="admin"
      name="role"
      value="admin"
      checked={role === "admin"}
      onChange={(e) => setRole(e.target.value)}
    />
    <label htmlFor="admin">Admin</label>
  </div>

  <input
    placeholder="Username"
    value={username}
    onChange={(e) => setUsername(e.target.value)}
  />

  <input
    placeholder="Email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
  />

  <input
    type="password"
    placeholder="Password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
  />

  <input
    placeholder="First Name"
    value={firstName}
    onChange={(e) => setFirstName(e.target.value)}
  />

  <input
    placeholder="Last Name"
    value={lastName}
    onChange={(e) => setLastName(e.target.value)}
  />

  <button type="submit">Register</button>
</form>
</div>
);
}
export default Register;
