import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Register.css";
import API from "../api";
import axios from "axios";

function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://127.0.0.1:8000/api/register/", { username, email, password, first_name: firstName, last_name: lastName },
        {headers: { 'Content-Type': 'application/json' }}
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
        <h2>Register</h2>
        <input placeholder="Username"
          value={username} onChange={(e) => setUsername(e.target.value)} /><br />
        <input placeholder="Email"
          value={email} onChange={(e) => setEmail(e.target.value)} /><br />
        <input type="password" placeholder="Password"
          value={password} onChange={(e) => setPassword(e.target.value)} /><br />
        <input placeholder="First Name"
          value={firstName} onChange={(e) => setFirstName(e.target.value)} /><br />
        <input placeholder="Last Name"
          value={lastName} onChange={(e) => setLastName(e.target.value)} /><br />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}
export default Register;
