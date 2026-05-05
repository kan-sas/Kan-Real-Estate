import { Currency, ListingPayload, ListingResponse, PageResponse, PropertyType, ValuationResponse } from "../types/api";
import { apiFetch } from "./client";
import { normalizeSpringPage, type SpringPageJson } from "./springPage";

type SearchParams = {
  page?: number;
  size?: number;
  currency?: Currency;
  city?: string;
  propertyType?: PropertyType | "";
};

export async function searchListings(params: SearchParams): Promise<PageResponse<ListingResponse>> {
  const query = new URLSearchParams({
    page: String(params.page ?? 0),
    size: String(params.size ?? 10),
    currency: params.currency ?? "EUR"
  });
  if (params.city?.trim()) query.set("city", params.city.trim());
  if (params.propertyType) query.set("propertyType", params.propertyType);
  const raw = await apiFetch<SpringPageJson<ListingResponse>>(`/api/listings?${query.toString()}`);
  return normalizeSpringPage(raw);
}

export async function myListings(token: string, currency: Currency): Promise<PageResponse<ListingResponse>> {
  const raw = await apiFetch<SpringPageJson<ListingResponse>>(
    `/api/listings/my?page=0&size=20&currency=${currency}`,
    {},
    token
  );
  return normalizeSpringPage(raw);
}

export function createListing(token: string, payload: ListingPayload) {
  return apiFetch<ListingResponse>("/api/listings", {
    method: "POST",
    body: JSON.stringify(payload)
  }, token);
}

export function updateListing(token: string, id: string, payload: Partial<ListingPayload>) {
  return apiFetch<ListingResponse>(`/api/listings/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload)
  }, token);
}

export function deleteListing(token: string, id: string) {
  return apiFetch<void>(`/api/listings/${id}`, { method: "DELETE" }, token);
}

export function estimateListing(token: string, id: string) {
  return apiFetch<ValuationResponse>(`/api/listings/${id}/valuation`, {}, token);
}
