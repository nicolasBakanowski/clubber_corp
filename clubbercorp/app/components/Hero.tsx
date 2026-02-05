/* eslint-disable @next/next/no-img-element */

export function Hero() {
  const handleScrollToSection1 = () => {
    if (typeof document === "undefined") return;
    const el = document.getElementById("section-1");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center bg-[url('/hero.png')] bg-cover bg-center pt-16 px-4 md:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.75)_0%,rgba(0,0,0,0.97)_75%)]"
      />

      <div className="relative z-10 flex w-full max-w-5xl flex-col items-center gap-7 text-left text-white md:items-stretch">
        <div className="flex w-full flex-col items-center gap-8 md:flex-row md:justify-between">
          <div className="flex flex-1 flex-col gap-5">
            <img
              src="/cluber.png"
              alt="Clubber - Todo tu boliche en un solo sistema"
              className="w-full p-10 max-w-[640px]"
            />

            <div className="max-w-[720px]">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white/70">
                Plataforma para boliches y eventos
              </p>
              <h1 className="mt-1 text-3xl font-bold leading-tight md:text-[2.8rem]">
                Todo tu boliche en un solo sistema
              </h1>
              <p className="mt-3 text-sm text-white/90 md:text-base">
                Gestioná boliches, eventos, tickets y accesos desde un solo
                sistema, con liquidaciones automáticas y pagos con Mercado Pago.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleScrollToSection1}
                  className="inline-flex items-center justify-center rounded-full bg-gradient-to-tr from-[#00ff85] to-[#00c2ff] px-8 py-3 text-sm font-bold text-[#0b0b0f] shadow-[0_0_18px_rgba(0,0,0,0.7)] transition-transform transition-shadow hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-[0_0_28px_rgba(0,0,0,0.85)] active:translate-y-0 active:scale-[0.99] active:shadow-[0_0_14px_rgba(0,0,0,0.7)]"
                >
                  Ver funcionalidades
                </button>
                <span className="text-xs text-white/80">
                  Pensado para boliches, bares y productores.
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-shrink-0 items-end justify-center pr-2 md:pr-8">
            <div className="relative w-[260px] sm:w-[300px] md:w-[360px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[18%_-18%_-6%_-18%] -z-10 bg-[radial-gradient(circle_at_50%_10%,rgba(0,255,133,0.18),transparent_55%)] blur-sm"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-[20%] -right-[20%] -z-10 "
              />
              <img
                src="/heroimage.png"
                alt="Vista de Clubber en el teléfono con acceso por QR"
                className="block w-full max-w-full "
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
