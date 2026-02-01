import { useEffect, useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import HabitTable from "../components/HabitTable";
import AISuggestion from "../components/AISuggestion";
import StreakCard from "../components/StreakCard";
import { ThemeContext } from "../context/ThemeContext";
import { getHabitsApi } from "../api/habitApi";

export default function Dashboard() {
  const { toggleTheme } = useContext(ThemeContext);
  const navigate = useNavigate();

  const [habits, setHabits] = useState([]);

  // ✅ Load habits from backend
  useEffect(() => {
    const loadHabits = async () => {
      try {
        const res = await getHabitsApi();
        setHabits(res.data);
      } catch (error) {
        console.log("Dashboard loadHabits error:", error);
        alert("Token invalid / please login again ❌");

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/");
      }
    };

    loadHabits();
  }, [navigate]);

  return (
    <div className="dashboard">
      <div className="top-bar">
        <h2>Monthly Habit Tracker</h2>

        <div style={{ display: "flex", gap: "10px" }}>
          <button onClick={toggleTheme}>🌙 / ☀️</button>

          <Link to="/profile" className="profile-icon">
            👤
          </Link>
        </div>
      </div>

      <AISuggestion habits={habits} />
      <StreakCard habits={habits} />
      <HabitTable habits={habits} setHabits={setHabits} />
    </div>
  );
}
