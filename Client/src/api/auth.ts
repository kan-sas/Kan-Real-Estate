import { TokenResponse } from "../types/api";
import { apiFetch } from "./client";

export function login(payload: { email: string; password: string }) {
  return apiFetch<TokenResponse>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function register(payload: {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
}) {
  return apiFetch<TokenResponse>("/api/auth/register", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function logout(token: string) {
  return apiFetch<void>("/api/auth/logout", { method: "POST" }, token);
}
