"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { USER_ROLES, type UserRole } from "@/lib/domain/constants";
import { registerSchema, type RegisterInput } from "@/lib/validations/auth";

interface RegisterFormProps {
  defaultRole: UserRole;
}

export function RegisterForm({ defaultRole }: RegisterFormProps) {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      role: defaultRole,
      companyName: ""
    }
  });

  const selectedRole = form.watch("role");
  const title = useMemo(
    () =>
      selectedRole === USER_ROLES.COMPANY_ADMIN
        ? "Crea tu cuenta empresarial"
        : "Crea tu cuenta de inversión",
    [selectedRole]
  );

  async function onSubmit(values: RegisterInput) {
    setServerError(null);

    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values)
    });

    const data = (await response.json()) as { error?: string; redirectTo?: string };

    if (!response.ok) {
      setServerError(data.error ?? "No se pudo crear la cuenta");
      return;
    }

    router.push(data.redirectTo ?? "/dashboard");
    router.refresh();
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <p className="text-sm font-medium text-muted-foreground">{title}</p>
      <p className="text-xs text-muted-foreground">
        Tus datos se usan para crear tu perfil y completar validaciones de identidad y cumplimiento.
      </p>

      <input type="hidden" {...form.register("role")} />

      <div className="space-y-2">
        <Label htmlFor="fullName">Nombre completo</Label>
        <Input id="fullName" placeholder="Tu nombre" {...form.register("fullName")} />
        {form.formState.errors.fullName ? (
          <p className="text-xs text-red-600">{form.formState.errors.fullName.message}</p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Correo electrónico</Label>
        <Input id="email" type="email" placeholder="tu@correo.com" {...form.register("email")} />
        {form.formState.errors.email ? (
          <p className="text-xs text-red-600">{form.formState.errors.email.message}</p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">Contraseña</Label>
        <Input id="password" type="password" placeholder="Mínimo 8 caracteres" {...form.register("password")} />
        {form.formState.errors.password ? (
          <p className="text-xs text-red-600">{form.formState.errors.password.message}</p>
        ) : null}
      </div>

      {selectedRole === USER_ROLES.COMPANY_ADMIN ? (
        <div className="space-y-2">
          <Label htmlFor="companyName">Nombre legal de la empresa</Label>
          <Input id="companyName" placeholder="Ej: Inversiones Caribe SRL" {...form.register("companyName")} />
          {form.formState.errors.companyName ? (
            <p className="text-xs text-red-600">{form.formState.errors.companyName.message}</p>
          ) : null}
        </div>
      ) : null}

      {serverError ? <p className="text-sm text-red-600">{serverError}</p> : null}

      <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? (
          <span className="inline-flex items-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            Creando cuenta...
          </span>
        ) : (
          "Crear cuenta"
        )}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        ¿Ya tienes cuenta?{" "}
        <Link href="/login" className="font-medium text-foreground hover:underline">
          Entrar
        </Link>
      </p>

      <p className="text-center text-xs text-muted-foreground">
        Al crear cuenta aceptas términos, política de datos y divulgación de riesgos.
      </p>
    </form>
  );
}
