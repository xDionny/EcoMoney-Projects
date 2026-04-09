import { USER_ROLES, type UserRole } from "@/lib/domain/constants";

export function getDashboardPath(role: UserRole) {
  if (role === USER_ROLES.COMPANY_ADMIN) return "/empresa/dashboard";
  if (role === USER_ROLES.PLATFORM_ADMIN) return "/dashboard";
  return "/dashboard";
}
