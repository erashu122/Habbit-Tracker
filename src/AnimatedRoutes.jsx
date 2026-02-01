import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";

const isLoggedIn = () => localStorage.getItem("user");

export default function AnimatedRoutes() {
  const location = useLocation();

  return (
    <div key={location.pathname} className="page">
      <Routes location={location}>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/dashboard"
          element={isLoggedIn() ? <Dashboard /> : <Navigate to="/" />}
        />
        <Route
          path="/profile"
          element={isLoggedIn() ? <Profile /> : <Navigate to="/" />}
        />
      </Routes>
    </div>
  );
}
