import api from "./axios";

const BASE_URL = "http://localhost:8080";

export const loginApi = (data) => api.post("/auth/login", data);
export const signupApi = (data) => api.post("/auth/signup", data);

