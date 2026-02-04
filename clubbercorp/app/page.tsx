/* eslint-disable @next/next/no-img-element */
"use client";

export default function Home() {
  return (
    <main>
      <header className="navbar">
        <div className="navbar-inner">
          <div className="navbar-logo">
            <img src="/cluber.png" alt="Clubber" />
          </div>
          <nav className="navbar-links">
            <a href="#section-1">Funcionalidades</a>
            <a href="#section-1">Beneficios</a>
          </nav>
        </div>
      </header>

      <section className="hero">
        <div className="hero-content">
          <div className="hero-glass">
            <div className="hero-left">
              <img
                src="/cluber.png"
                alt="Clubber - Todo tu boliche en un solo sistema"
                className="hero-logo"
              />
              <div className="hero-text">
                <p className="hero-eyebrow">
                  Plataforma para boliches y eventos
                </p>
                <h1 className="hero-heading">
                  Todo tu boliche en un solo sistema
                </h1>
                <p className="hero-subtitle">
                  Gestioná boliches, eventos, tickets y accesos desde un solo
                  sistema, con liquidaciones automáticas y pagos con Mercado
                  Pago.
                </p>
                <div className="hero-actions">
                  <button
                    className="hero-cta"
                    onClick={() => {
                      const el = document.getElementById("section-1");
                      el?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    Ver funcionalidades
                  </button>
                  <span className="hero-actions-note">
                    Pensado para boliches, bares y productores.
                  </span>
                </div>
              </div>
            </div>

            <div className="hero-right">
              <div className="hero-phone-shell">
                <img
                  src="/heroimage.png"
                  alt="Vista de Clubber en el teléfono con acceso por QR"
                  className="hero-phone"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
