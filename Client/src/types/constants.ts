import { Currency, ListingStatus, LocationType, PropertyCondition, PropertyType, Role } from "./api";

export const PROPERTY_TYPES: PropertyType[] = ["APARTMENT", "HOUSE", "ROOM", "COMMERCIAL", "LAND"];
export const LOCATION_TYPES: LocationType[] = ["CENTER", "OUTSKIRTS"];
export const CONDITIONS: PropertyCondition[] = ["EXCELLENT", "GOOD", "SATISFACTORY"];
export const CURRENCIES: Currency[] = ["USD", "EUR", "RUB"];
export const ROLES: Role[] = ["USER", "ADMIN"];
export const MODERATION_STATUSES: ListingStatus[] = ["APPROVED", "REJECTED"];
