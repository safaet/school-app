import { useNavigate } from "react-router-dom";

function LogoutButton() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    navigate("/login");
  };

  return (
    <button onClick={handleLogout} style={{ marginLeft: "10px" }}>
      Logout
    </button>
  );
}

export default LogoutButton;
