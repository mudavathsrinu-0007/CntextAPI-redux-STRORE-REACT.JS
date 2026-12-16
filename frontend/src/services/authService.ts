import api from "../api/axiosInstance";
import type { LoginForm } from "../schemas/loginSchema";
import type { SignupForm } from "../schemas/signupSchema";
import type { LoginResponse, SignupResponse } from "../types/auth";

export async function login(data: LoginForm) {
  const response = await api.post<LoginResponse>("/auth/login", data);
  return response.data;
}

export async function signup(data: Omit<SignupForm, "confirmPassword">) {
  const response = await api.post<SignupResponse>("/auth/signup", data);
  return response.data;
}
