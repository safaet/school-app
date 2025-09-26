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
  const [role, setRole] = useState("student");
  const [photo, setPhoto] = useState(null);
  const [rollNumber, setRollNumber] = useState("");
  const [departmentName, setDepartmentName] = useState("");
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

    if (role === "student") {
      formData.append("student_id", rollNumber);
      // if (photo) {
      //   formData.append("photo", photo);
      // }
    } else if (role === "teacher") {
      formData.append("teacher_department", departmentName);
      // if (photo) {
      //   formData.append("photo", photo);
      // }
    }

    try {
      await axios.post("http://127.0.0.1:8000/api/register/", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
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
        alert(
          "Registration failed: Cannot connect to server. Make sure the backend is running."
        );
      } else {
        alert(`Registration failed: ${err.message || "Unknown error"}`);
      }
    }
  };

  return (
    <div className="register-container">
      <form className="register-form" onSubmit={handleRegister}>
        <h2>Register</h2>
        <div className="role-selector">
          <input type="radio" id="student" name="role" value="student" checked={role === "student"} onChange={(e) => setRole(e.target.value)} />
          <label htmlFor="student">Student</label>
          <input type="radio" id="teacher" name="role" value="teacher" checked={role === "teacher"} onChange={(e) => setRole(e.target.value)} />
          <label htmlFor="teacher">Teacher</label>
          <input type="radio" id="admin" name="role" value="admin" checked={role === "admin"} onChange={(e) => setRole(e.target.value)} />
          <label htmlFor="admin">Admin</label>
        </div>

        <label>Username</label>
        <input type="text" placeholder="Username"
          value={username} onChange={(e) => setUsername(e.target.value)} />
        <label>Email</label>
        <input type="email" placeholder="Email"
          value={email} onChange={(e) => setEmail(e.target.value)} />
        <label>Password</label>
        <input type="password" placeholder="Password"
          value={password} onChange={(e) => setPassword(e.target.value)} />
        <label>First Name</label>
        <input type="text" placeholder="First Name"
          value={firstName} onChange={(e) => setFirstName(e.target.value)} />
        <label>Last Name</label>
        <input type="text" placeholder="Last Name"
          value={lastName} onChange={(e) => setLastName(e.target.value)} />

        {role === 'student' && (
          <>
            <label>Roll Number</label>
            <input type="text" placeholder="Roll Number"
              value={rollNumber} onChange={(e) => setRollNumber(e.target.value)} />
            <label>Photo</label>
            <input type="file" onChange={(e) => setPhoto(e.target.files[0])} />
            {photo && <img src={URL.createObjectURL(photo)} alt="preview" className="image-preview"/>}
          </>
        )}

        {role === 'teacher' && (
          <>
            <label>Department Name</label>
            <input type="text" placeholder="Department Name"
              value={departmentName} onChange={(e) => setDepartmentName(e.target.value)} />
            <label>Photo</label>
            <input type="file" onChange={(e) => setPhoto(e.target.files[0])} />
            {photo && <img src={URL.createObjectURL(photo)} alt="preview" className="image-preview"/>}
          </>
        )}

        <button type="submit">Register</button>
      </form>
    </div>
  );
}
export default Register;
