import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginApi } from "../api/authApi";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      const res = await loginApi({ email, password });

      // ✅ BACKEND RETURNS TOKEN STRING
      localStorage.setItem("token", res.data);

      localStorage.setItem("user", JSON.stringify({ email }));

      navigate("/dashboard");
    } catch (err) {
      alert(err?.response?.data || "Login failed ❌");
    }
  };

  return (
    <div className="auth-page">
      <h2>Habit Tracker Login</h2>

      <input
        type="email"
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

      <button onClick={login}>Login</button>

      <p>
        New user? <Link to="/signup">Signup</Link>
      </p>
    </div>
  );
}
