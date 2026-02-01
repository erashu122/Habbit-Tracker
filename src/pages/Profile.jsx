import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="auth-page">
      <h2>Profile</h2>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
