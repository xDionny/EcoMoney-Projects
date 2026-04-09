export const USER_ROLES = {
  INVESTOR: "INVESTOR",
  COMPANY_ADMIN: "COMPANY_ADMIN",
  PLATFORM_ADMIN: "PLATFORM_ADMIN"
} as const;

export type UserRole = (typeof USER_ROLES)[keyof typeof USER_ROLES];

export const USER_STATUS = {
  ACTIVE: "ACTIVE",
  PENDING: "PENDING",
  SUSPENDED: "SUSPENDED"
} as const;

export const CURRENCIES = {
  USD: "USD",
  DOP: "DOP",
  EUR: "EUR"
} as const;

export type CurrencyCode = (typeof CURRENCIES)[keyof typeof CURRENCIES];
