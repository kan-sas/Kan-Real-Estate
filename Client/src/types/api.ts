export type Role = "USER" | "ADMIN";
export type ListingStatus = "PENDING" | "APPROVED" | "REJECTED";
export type PropertyType = "APARTMENT" | "HOUSE" | "ROOM" | "COMMERCIAL" | "LAND";
export type LocationType = "CENTER" | "OUTSKIRTS";
export type PropertyCondition = "EXCELLENT" | "GOOD" | "SATISFACTORY";
export type Currency = "USD" | "EUR" | "RUB";

export type UserResponse = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string | null;
  role: Role;
  enabled: boolean;
  createdAt: string;
};

export type TokenResponse = {
  accessToken: string;
  tokenType: string;
  expiresInSeconds: number;
  user: UserResponse;
};

export type ListingResponse = {
  id: string;
  ownerId: string;
  ownerEmail: string;
  title: string;
  description: string;
  priceByn: number;
  price: number;
  currency: Currency;
  conversionError: boolean;
  area: number;
  propertyType: PropertyType;
  status: ListingStatus;
  city: string;
  street: string;
  house: string;
  apartment: string | null;
  district: string | null;
  locationType: LocationType;
  latitude: number | null;
  longitude: number | null;
  rooms: number;
  floor: number;
  totalFloors: number;
  constructionYear: number;
  condition: PropertyCondition;
  photoUrls: string[];
  createdAt: string;
  updatedAt: string;
};

export type ValuationResponse = {
  reportId: string;
  listingId: string;
  propertyType: PropertyType;
  city: string;
  area: number;
  averagePricePerSquareMeter: number;
  coefficient: number;
  estimatedPriceByn: number;
  createdAt: string;
};

export type ApiErrorResponse = {
  timestamp: string;
  status: number;
  error: string;
  message: string;
  path: string;
  validationErrors?: Record<string, string>;
};

export type PageResponse<T> = {
  content: T[];
  totalPages: number;
  number: number;
  /** Заполняется после normalizeSpringPage; для пустого каталога может быть 0. */
  totalElements?: number;
};

export type ListingPayload = {
  title: string;
  description: string;
  priceByn: number;
  area: number;
  propertyType: PropertyType;
  city: string;
  street: string;
  house: string;
  apartment?: string;
  district?: string;
  locationType: LocationType;
  rooms: number;
  floor: number;
  totalFloors: number;
  constructionYear: number;
  condition: PropertyCondition;
  photoUrls: string[];
};
