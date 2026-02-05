export function FeaturesSection() {
  const features = [
    {
      title: "Gestión de listas y preventa",
      description:
        "Armá listas, códigos y preventas en segundos, con cupos y horarios configurables para cada evento.",
      tag: "Listas & Preventas",
      items: [
        "Listas con horario y cupo",
        "Preventa por QR o link",
        "Segmentación por tipo de cliente",
      ],
    },
    {
      title: "Tickets digitales y QR",
      description:
        "Generá tickets únicos con QR, evitá falsificaciones y controlá accesos en tiempo real desde la app.",
      tag: "Accesos",
      items: [
        "Tickets únicos e intransferibles",
        "Validación por app móvil",
        "Control de reingresos",
      ],
    },
    {
      title: "Control de cajas y barras",
      description:
        "Seguimiento de cajas, barras y consumos en vivo, para que siempre sepas cuánto se está vendiendo.",
      tag: "Operación",
      items: [
        "Apertura y cierre de caja",
        "Control de movimientos por usuario",
        "Alertas por desvíos",
      ],
    },
    {
      title: "Liquidaciones automáticas",
      description:
        "Calculá y generá liquidaciones para DJs, productores y socios sin planillas manuales ni errores.",
      tag: "Finanzas",
      items: [
        "Esquemas de reparto configurables",
        "Cálculo automático por evento",
        "Historial de liquidaciones",
      ],
    },
    {
      title: "Pagos con Mercado Pago",
      description:
        "Cobrá entradas y consumos con Mercado Pago integrado, con conciliación automática dentro del sistema.",
      tag: "Pagos",
      items: [
        "Links y QR de cobro",
        "Conciliación con ventas del sistema",
        "Reporte de comisiones",
      ],
    },
    {
      title: "Reportes en tiempo real",
      description:
        "Estadísticas de asistencia, facturación y consumo, para tomar decisiones con datos y no con intuición.",
      tag: "Analytics",
      items: [
        "Dashboard por evento y por local",
        "Comparativa entre fechas",
        "Exportación a Excel/Sheets",
      ],
    },
  ];

  return (
    <section
      id="section-1"
      className="section-1 px-4 py-16 md:px-8"
      aria-labelledby="features-heading"
    >
      <div className="section-1-content mx-auto flex w-full max-w-6xl flex-col gap-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
            FUNCIONALIDADES CLAVE
          </p>
          <h2
            id="features-heading"
            className="mt-2 text-3xl font-bold leading-tight md:text-[2.2rem]"
          >
            Todo lo que necesitás para operar tu boliche en un solo lugar
          </h2>
          <p className="mt-3 text-sm text-white/90 md:text-base">
            Clubber integra gestión, venta, acceso y liquidaciones para que tu
            equipo trabaje alineado: puerta, barra, producción y administración
            mirando los mismos datos.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="group relative overflow-hidden rounded-2xl border border-white/8 bg-white/4 p-5 text-left shadow-[0_0_40px_rgba(0,0,0,0.9)] backdrop-blur-md transition-transform transition-shadow hover:-translate-y-1 hover:shadow-[0_0_55px_rgba(0,0,0,1)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(0,255,133,0.22),transparent_55%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />

              <div className="relative z-10 flex flex-col gap-3">
                <span className="inline-flex w-fit items-center rounded-full border border-white/12 bg-black/40 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-white/70">
                  {feature.tag}
                </span>
                <h3 className="text-lg font-semibold leading-snug">
                  {feature.title}
                </h3>
                <p className="text-xs text-white/85 md:text-sm">
                  {feature.description}
                </p>
                <ul className="mt-1 flex flex-col gap-1 text-[0.7rem] text-white/80 md:text-xs">
                  {feature.items?.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-[3px] inline-block h-[6px] w-[6px] flex-shrink-0 rounded-full bg-gradient-to-tr from-[#00ff85] to-[#00c2ff]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-2 max-w-3xl text-center text-xs text-white/70 md:text-sm">
          Pensado para boliches, bares, festivales y productores que quieren
          profesionalizar la operación sin sumar complejidad. Desde la puerta
          hasta la rendición final, todo pasa por Clubber.
        </div>
      </div>
    </section>
  );
}
