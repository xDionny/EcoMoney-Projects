import { z } from "zod";

import { USER_ROLES } from "@/lib/domain/constants";

export const loginSchema = z.object({
  email: z.string().min(1, "El correo es obligatorio").email("Correo inválido"),
  password: z.string().min(8, "La contraseña debe tener al menos 8 caracteres")
});

export const registerSchema = z
  .object({
    fullName: z.string().min(2, "Tu nombre debe tener al menos 2 caracteres"),
    email: z.string().min(1, "El correo es obligatorio").email("Correo inválido"),
    password: z
      .string()
      .min(8, "La contraseña debe tener al menos 8 caracteres")
      .regex(/[A-Z]/, "Incluye al menos una mayúscula")
      .regex(/[0-9]/, "Incluye al menos un número"),
    role: z.enum([USER_ROLES.INVESTOR, USER_ROLES.COMPANY_ADMIN, USER_ROLES.PLATFORM_ADMIN]),
    companyName: z.string().optional()
  })
  .superRefine((data, ctx) => {
    if (data.role === USER_ROLES.COMPANY_ADMIN && (!data.companyName || data.companyName.length < 2)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["companyName"],
        message: "El nombre de la empresa es obligatorio"
      });
    }
  });

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
