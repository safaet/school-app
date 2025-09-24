import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./style/Logout.css";

function Logout() {
  const navigate = useNavigate();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = () => {
    setIsLoggingOut(true);
    localStorage.removeItem("user");
    
    // Simulate a brief delay for the logout process
    setTimeout(() => {
      navigate("/");
    }, 1500);
  };

  if (isLoggingOut) {
    return (
      <div className="logout-container">
        <div className="logout-box">
          <div className="logout-icon">👋</div>
          <h2 className="logout-title">Goodbye!</h2>
          <p className="logout-progress">
            Logging you out safely<span className="loading-dots"></span>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="logout-container">
      <div className="logout-box">
        <div className="logout-icon">🔒</div>
        <h2 className="logout-title">Confirm Logout</h2>
        <p className="logout-message">
          Are you sure you want to log out? You'll need to log in again to access your profile and settings.
        </p>
        <div className="logout-buttons">
          <button className="logout-confirm" onClick={handleLogout}>
            Yes, Log Out
          </button>
          <Link to="/profile">
            <button className="logout-cancel">
              Cancel
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Logout;
