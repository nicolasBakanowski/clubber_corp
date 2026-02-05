/* eslint-disable @next/next/no-img-element */

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-gradient-to-b from-black/80 via-black/40 to-transparent backdrop-blur-2xl backdrop-saturate-150 px-4 md:px-8">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-6 py-3">
        <div className="flex items-center">
          <img
            src="/cluber.png"
            alt="Clubber"
            className="h-[34px] w-auto block"
          />
        </div>
        <nav className="hidden items-center gap-6 text-sm text-white/85 md:flex">
          <a
            href="#section-1"
            className="transition-opacity hover:opacity-100"
          >
            Funcionalidades
          </a>
          <a
            href="#section-1"
            className="transition-opacity hover:opacity-100"
          >
            Beneficios
          </a>
        </nav>
      </div>
    </header>
  );
}

