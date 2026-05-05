import { ListingResponse, ListingStatus, PageResponse, UserResponse } from "../types/api";
import { apiFetch } from "./client";
import { normalizeSpringPage, type SpringPageJson } from "./springPage";

export async function fetchUsers(token: string): Promise<PageResponse<UserResponse>> {
  const raw = await apiFetch<SpringPageJson<UserResponse>>("/api/admin/users?page=0&size=20", {}, token);
  return normalizeSpringPage(raw);
}

export function updateUser(
  token: string,
  id: string,
  payload: { firstName: string; lastName: string; phone?: string; role: "USER" | "ADMIN"; enabled: boolean }
) {
  return apiFetch<UserResponse>(`/api/admin/users/${id}`, {
    method: "PATCH",
    body: JSON.stringify(payload)
  }, token);
}

export function disableUser(token: string, id: string) {
  return apiFetch<void>(`/api/admin/users/${id}`, { method: "DELETE" }, token);
}

export async function fetchAdminListings(token: string): Promise<PageResponse<ListingResponse>> {
  const raw = await apiFetch<SpringPageJson<ListingResponse>>("/api/admin/listings?page=0&size=20", {}, token);
  return normalizeSpringPage(raw);
}

export function moderateListing(token: string, id: string, status: ListingStatus, reason: string) {
  return apiFetch<ListingResponse>(`/api/admin/listings/${id}/moderation`, {
    method: "PATCH",
    body: JSON.stringify({ status, reason })
  }, token);
}
