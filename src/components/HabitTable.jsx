import { useState, useEffect } from "react";
import { deleteHabitApi } from "../api/habitApi";


const habitSuggestions = [
  "Wake up early",
  "Sleep before 11 PM",
  "Study 2 hours",
  "Drink 3L water",
  "Workout / Walk",
  "Meditation",
  "Reading books",
  "Practice coding",
];

const months = [
  { name: "January", days: 31 },
  { name: "February", days: 28 },
  { name: "March", days: 31 },
  { name: "April", days: 30 },
  { name: "May", days: 31 },
  { name: "June", days: 30 },
  { name: "July", days: 31 },
  { name: "August", days: 31 },
  { name: "September", days: 30 },
  { name: "October", days: 31 },
  { name: "November", days: 30 },
  { name: "December", days: 31 },
];

export default function HabitTable({ habits = [], setHabits }) {
  const today = new Date().getDate() - 1;

  const [monthIndex, setMonthIndex] = useState(new Date().getMonth());
  const [year, setYear] = useState(new Date().getFullYear());
  const [habitName, setHabitName] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredSuggestions, setFilteredSuggestions] = useState([]);

  const isLeapYear = (y) =>
    (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;

  const daysInMonth =
    months[monthIndex].name === "February" && isLeapYear(year)
      ? 29
      : months[monthIndex].days;

  // 🔧 FIX backend habits → always proper days[]
  useEffect(() => {
    if (!Array.isArray(habits)) return;

    const updated = habits.map((h) => ({
      ...h,
      days:
        Array.isArray(h.days) && h.days.length === daysInMonth
          ? h.days
          : Array(daysInMonth).fill(false),
      completedToday: h.days?.[today] || false,
    }));

    setHabits(updated);
    // eslint-disable-next-line
  }, []);

  // ➕ Add habit (frontend only for now)
  const addHabit = () => {
    if (!habitName.trim()) return;

    setHabits([
      ...habits,
      {
        id: Date.now(), // temp id (backend id आएगा later)
        name: habitName,
        days: Array(daysInMonth).fill(false),
        completedToday: false,
      },
    ]);

    setHabitName("");
  };

  // ✔️ Toggle checkbox
  const toggleDay = (hIndex, dIndex) => {
    const updated = [...habits];
    updated[hIndex].days[dIndex] = !updated[hIndex].days[dIndex];

    if (dIndex === today) {
      updated[hIndex].completedToday = updated[hIndex].days[dIndex];
    }

    setHabits(updated);
  };

  // 🗑️ DELETE habit (DB + UI)
  const deleteHabit = async (id) => {
    if (!window.confirm("Delete this habit?")) return;

    try {
      await deleteHabitApi(id); // backend delete
      setHabits(habits.filter((h) => h.id !== id)); // UI update
    } catch (err) {
      alert("Delete failed ❌");
    }
  };

  return (
    <div>
      {/* Month selector */}
      <div className="month-bar">
        <select
          value={monthIndex}
          onChange={(e) => {
            setMonthIndex(Number(e.target.value));
            setHabits([]);
          }}
        >
          {months.map((m, i) => (
            <option key={i} value={i}>
              {m.name}
            </option>
          ))}
        </select>

        <input
          type="number"
          value={year}
          onChange={(e) => {
            setYear(Number(e.target.value));
            setHabits([]);
          }}
        />
      </div>

      {/* Add habit */}
      <div className="add-habit">
        <div style={{ position: "relative", width: "100%" }}>
          <input
            type="text"
            placeholder="Enter habit name"
            value={habitName}
            onFocus={() => {
              setShowSuggestions(true);
              setFilteredSuggestions(habitSuggestions);
            }}
            onChange={(e) => {
              const v = e.target.value;
              setHabitName(v);
              setFilteredSuggestions(
                habitSuggestions.filter((h) =>
                  h.toLowerCase().includes(v.toLowerCase())
                )
              );
            }}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
          />

          {showSuggestions && filteredSuggestions.length > 0 && (
            <ul className="suggestion-box">
              {filteredSuggestions.map((s, i) => (
                <li key={i} onClick={() => setHabitName(s)}>
                  {s}
                </li>
              ))}
            </ul>
          )}
        </div>

        <button onClick={addHabit}>Add Habit</button>
      </div>

      {/* Table */}
      <div className="table-wrapper">
        <table className="habit-table">
          <thead>
            <tr>
              <th>Habit</th>
              {[...Array(daysInMonth)].map((_, i) => (
                <th key={i}>{i + 1}</th>
              ))}
              <th>🗑️</th>
            </tr>
          </thead>

          <tbody>
            {habits.map((habit, hIndex) => (
              <tr key={habit.id}>
                <td className="habit-name">{habit.name}</td>

                {habit.days.map((done, dIndex) => (
                  <td key={dIndex}>
                    <input
                      type="checkbox"
                      checked={done}
                      onChange={() => toggleDay(hIndex, dIndex)}
                    />
                  </td>
                ))}

                {/* DELETE ICON */}
                <td>
                  <button
                    onClick={() => deleteHabit(habit.id)}
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      fontSize: "18px",
                    }}
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
