import api from "./axios";

// ✅ GET all habits
export const getHabitsApi = () => api.get("/habits");

// ✅ ADD habit
export const addHabitApi = (data) => api.post("/habits", data);

// ✅ UPDATE habit
export const updateHabitApi = (id, data) => api.put(`/habits/${id}`, data);

// ✅ DELETE habit
export const deleteHabitApi = (id) => api.delete(`/habits/${id}`);
