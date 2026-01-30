import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    navigate("/login");
  };

  return (
    <nav style={{ padding: "10px", background: "#eee" }}>
      <Link to="/" style={{ margin: "10px" }}>Home</Link>
      <Link to="/login" style={{ margin: "10px" }}>Login</Link>
      <Link to="/register" style={{ margin: "10px" }}>Register</Link>
      <Link to="/profile" style={{ margin: "10px" }}>Profile</Link>
      <button onClick={handleLogout} style={{ margin: "10px" }}>
        Logout
      </button>
    </nav>
  );
}

export default Navbar;
