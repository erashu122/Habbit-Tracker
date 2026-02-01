import api from "./axios";

// ✅ Month Logs
export const getMonthLogsApi = (month, year) =>
  api.get(`/api/logs/month?month=${month}&year=${year}`);

// ✅ Toggle checkbox
export const toggleHabitLogApi = (habitId, date) =>
  api.post("/api/logs/toggle", { habitId, date });

// ✅ Streak
export const getStreakApi = () => api.get("/api/logs/streak");
