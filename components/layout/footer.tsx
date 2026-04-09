export function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="container grid gap-8 py-10 md:grid-cols-4">
        <div>
          <p className="text-base font-semibold">EcoCapital RD</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Inversión clara en República Dominicana para la diáspora y el inversionista local.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold">Producto</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>Acciones</li>
            <li>Bonos</li>
            <li>ETF</li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold">Empresas</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>Aplicar para emitir</li>
            <li>Perfil empresarial</li>
            <li>Base de inversionistas</li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold">Confianza</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>KYC y verificación</li>
            <li>Disclosures de riesgo</li>
            <li>Trazabilidad y auditoría</li>
          </ul>
        </div>
      </div>
      <div className="border-t py-4">
        <p className="container text-xs text-muted-foreground">
          © 2026 EcoCapital RD. Plataforma en diseño; su implementación final requiere validación legal y regulatoria local.
        </p>
      </div>
    </footer>
  );
}
