import type { PageResponse } from "../types/api";

/** Spring Data `Page` JSON (Spring Boot 4 / Jackson 3 — метаданные во вложенном `page`). */
export type SpringPageJson<T> = {
  content?: T[];
  page?: {
    size: number;
    number: number;
    totalElements: number;
    totalPages: number;
  };
  /** Плоский вид (часто Spring Boot 2–3). */
  totalPages?: number;
  number?: number;
  totalElements?: number;
};

export function normalizeSpringPage<T>(raw: SpringPageJson<T>): PageResponse<T> {
  const content = Array.isArray(raw.content) ? raw.content : [];
  const nested = raw.page;
  if (nested) {
    return {
      content,
      totalPages: nested.totalPages ?? 0,
      number: nested.number ?? 0,
      totalElements: nested.totalElements ?? content.length
    };
  }
  return {
    content,
    totalPages: raw.totalPages ?? 0,
    number: raw.number ?? 0,
    totalElements: raw.totalElements ?? content.length
  };
}
