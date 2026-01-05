import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-emerald-100 bg-linear-to-t from-emerald-50/70 via-white to-white dark:border-emerald-900/60 dark:from-emerald-950/60 dark:via-(--surface) dark:to-(--surface)">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 text-sm text-slate-600 dark:text-slate-300 sm:px-6 lg:px-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">
            PRECERULO
          </p>
          <p>
            ONG comunitaria por la protección de los cerros de El Rulo, Millahue y Chillehue,
            comuna de Coinco, Chile.
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} PRECERULO. ONG sin fines de lucro.
          </p>
        </div>

        <div className="flex flex-col gap-4 text-sm sm:flex-row sm:items-center sm:gap-8">
          <div className="flex flex-wrap gap-3">
            <Link
              href="/participa"
              className="text-xs font-medium text-emerald-700 hover:text-emerald-900 dark:text-emerald-300 dark:hover:text-emerald-100"
            >
              Participa
            </Link>
            <Link
              href="/donar"
              className="text-xs font-medium text-emerald-700 hover:text-emerald-900 dark:text-emerald-300 dark:hover:text-emerald-100"
            >
              Donar
            </Link>
            <Link
              href="/contacto"
              className="text-xs font-medium text-emerald-700 hover:text-emerald-900 dark:text-emerald-300 dark:hover:text-emerald-100"
            >
              Contacto
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs">Redes</span>
            <div className="flex items-center gap-2">
              <a
                href="https://instagram.com/precerulo"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram de PRECERULO"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-emerald-200 text-emerald-800 hover:bg-emerald-50 dark:border-emerald-700 dark:text-emerald-50 dark:hover:bg-emerald-900/60"
              >
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                >
                  <rect
                    x="4"
                    y="4"
                    width="16"
                    height="16"
                    rx="5"
                    ry="5"
                  />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.8" />
                </svg>
              </a>
              <a
                href="mailto:precerulo@gmail.com"
                aria-label="Correo de contacto PRECERULO"
                className="inline-flex h-8 items-center rounded-full border border-emerald-200 px-3 text-xs font-medium text-emerald-800 hover:bg-emerald-50 dark:border-emerald-700 dark:text-emerald-50 dark:hover:bg-emerald-900/60"
              >
                precerulo@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}


