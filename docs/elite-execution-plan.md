# EcoCapital RD · Plan ejecutable (MVP + V2)

## 1) Norte de producto
**Tesis:** Convertir parte de la remesa en patrimonio invertido en República Dominicana, con educación integrada, transparencia y flujo compatible con cumplimiento.

**Público primario:** diáspora dominicana (EE.UU. y otros países).

**Principios de diseño y cumplimiento:**
- información clara, objetiva y verificable;
- onboarding con validación de identidad;
- perfil de inversionista y suitability;
- divulgación de riesgos por producto;
- protección de datos y atención al cliente.

---

## 2) Roadmap de ejecución

## MVP (0-12 semanas)
1. Landing premium con narrativa remesa → inversión → impacto país.
2. Onboarding base: registro, login, verificación por código, estados de cuenta.
3. Dashboard inversionista con KPIs clave y seguimiento de remesa invertida.
4. Marketplace inicial con instrumentos conceptuales DOP/USD y ficha básica.
5. Módulo Invierte tu remesa (split + reglas + simulación educativa).
6. Educación integrada (módulos cortos + test de perfil).
7. Módulo emisor base (solicitud + checklist + estado).
8. Centro de confianza/cumplimiento y disclosures.

## V2 (12-24 semanas)
1. Suitability automatizado por instrumento.
2. Reglas avanzadas de remesa (redondeo, metas múltiples, rebalanceo básico).
3. Ficha de instrumento expandida (documentos, liquidez, riesgos detallados).
4. Panel impacto con series históricas y comparativos.
5. Backoffice conceptual para revisión KYC/emisores y trazabilidad.
6. Notificaciones inteligentes y alertas didácticas contextuales.

---

## 3) User stories con criterios de aceptación

### Inversionista diáspora
**US-01:** Como usuario quiero dividir mi remesa entre consumo, ahorro e inversión para construir patrimonio sin dejar de apoyar a mi familia.
- Debe permitir porcentaje por categoría.
- Debe mostrar montos derivados en tiempo real.
- Debe guardar reglas recurrentes.

**US-02:** Como usuario quiero ver instrumentos en DOP y USD para elegir según riesgo y moneda.
- Debe filtrar por moneda, riesgo, plazo y mínimo.
- Cada tarjeta debe mostrar tipo, riesgo y destino de fondos.
- Debe mostrar aviso de suitability.

**US-03:** Como usuario quiero un panel claro de rendimiento y riesgo para entender mi situación.
- Debe mostrar balance, rendimiento, exposición por moneda y perfil de riesgo.
- Debe incluir historial de movimientos con trazabilidad de remesa.

### Educación
**US-04:** Como usuario novato quiero aprender antes de invertir para tomar decisiones informadas.
- Debe incluir módulos cortos.
- Debe incluir test de perfil de riesgo.
- Debe incluir aviso de que no es asesoría personalizada.

### Emisor
**US-05:** Como empresa quiero aplicar a levantamiento de capital con checklist claro para saber qué me falta.
- Debe mostrar etapas del proceso.
- Debe mostrar checklist documental y estado.
- Debe incluir nota de sujeción regulatoria.

---

## 4) Diseño de componentes (sistema)

## Base UI
- `Button`: `default`, `secondary`, `ghost` + estados `hover`, `disabled`, `loading`.
- `Input`: helper text + error message + valid state.
- `Card`: variantes `default`, `elevated`, `soft`.
- `Badge`: `default`, `soft`, `risk` (`low`, `medium`, `high`).

## Producto
- `InstrumentCard`
- `RemittanceSplitCard`
- `SuitabilityNotice`
- `ImpactMetricCard`
- `IssuerChecklist`
- `EducationModuleCard`

---

## 5) Eventos de producto (analytics sugerido)

- `landing_cta_click`
- `onboarding_started`
- `onboarding_step_completed`
- `risk_profile_completed`
- `remittance_rule_created`
- `instrument_viewed`
- `instrument_watchlisted`
- `investment_intent_submitted`
- `issuer_application_started`
- `issuer_document_uploaded`

---

## 6) Riesgos y mitigación

1. **Riesgo de sobrepromesa financiera**
   - Mitigación: disclaimers visibles y lenguaje sin garantías.

2. **Fricción en onboarding/KYC**
   - Mitigación: wizard progresivo, guardado de progreso y estado claro.

3. **Confusión entre educación y recomendación**
   - Mitigación: etiquetar educación como contenido informativo no personalizado.

4. **Desalineación regulatoria**
   - Mitigación: módulos con texto "sujeto a aprobación regulatoria" y revisión legal previa a producción.

---

## 7) Definition of Done (DoD)

- UX consistente mobile-first en rutas públicas, inversionista y empresa.
- Copys legales mínimos presentes en módulos críticos.
- Estados de error/carga/empty definidos.
- Navegación sin rutas rotas.
- Métricas básicas de uso disponibles.
- Revisión final de contenido de riesgo y cumplimiento.
