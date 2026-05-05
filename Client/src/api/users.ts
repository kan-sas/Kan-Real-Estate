import { UserResponse } from "../types/api";
import { apiFetch } from "./client";

type UpdateProfilePayload = {
  firstName?: string;
  lastName?: string;
  phone?: string;
};

export function fetchMe(token: string) {
  return apiFetch<UserResponse>("/api/users/me", {}, token);
}

export function updateMe(token: string, payload: UpdateProfilePayload) {
  return apiFetch<UserResponse>("/api/users/me", {
    method: "PATCH",
    body: JSON.stringify(payload)
  }, token);
}
