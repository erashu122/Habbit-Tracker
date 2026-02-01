import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signupApi } from "../api/authApi";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const signup = async () => {
    if (!name || !email || !password) {
      alert("Fill all fields");
      return;
    }

    try {
      await signupApi({ name, email, password });

      alert("Signup successful ✅ Now login!");
      navigate("/");
    } catch (err) {
      alert(err?.response?.data || "Signup failed ❌");
    }
  };

  return (
    <div className="auth-page">
      <h2>Create Account</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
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

      <button onClick={signup}>Signup</button>

      <p style={{ marginTop: "10px" }}>
        Already have account? <Link to="/">Login</Link>
      </p>
    </div>
  );
}
