import { BrowserRouter, Route, Routes } from "react-router-dom";
import './App.css';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from "./pages/Profile";
import Logout from "./pages/Logout";
import Admin from "./pages/Admin";


function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div style={{ padding: "20px"}}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/logout" element={<Logout />} />
        <Route path="/admin" element={<Admin />} />

      </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
