 "use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/el-cerro-es-de-todos", label: "Campaña" },
  // Ocultos del menú por ahora (las páginas siguen existiendo). Descomentar para mostrarlos.
  // { href: "/historia", label: "Historia" },
  { href: "/ecosistema", label: "Ecosistema" },
  // { href: "/casos", label: "Casos inspiradores" },
  // { href: "/blog", label: "Noticias" },
  { href: "/participa", label: "Participa" },
  { href: "/donar", label: "Donar" },
  // { href: "/galeria", label: "Galería" },
  { href: "/contacto", label: "Contacto" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  function isActive(href: string): boolean {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  }

  return (
    <header className="sticky top-0 z-40 border-b border-emerald-100 bg-linear-to-b from-emerald-50/90 via-white/90 to-white/90 backdrop-blur dark:border-emerald-900/60 dark:from-emerald-950/90 dark:via-surface/90 dark:to-surface/90">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2">
            {/* Logo de la ONG */}
            <div className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl via-white/90 shadow-md">
              {/* Logo de la ONG - Coloca tu logo en /public/logo/logo.png */}
              <img
                src="/logo/logo.png"
                alt="Logo PRECERULO"
                className="h-full w-full object-contain p-1"
                onError={(e) => {
                  // Si no existe el logo, muestra el placeholder "PR"
                  const target = e.target as HTMLImageElement;
                  target.style.display = "none";
                  const parent = target.parentElement;
                  if (parent && !parent.querySelector(".logo-placeholder")) {
                    const placeholder = document.createElement("span");
                    placeholder.className = "logo-placeholder text-xs font-semibold text-white";
                    placeholder.textContent = "PR";
                    parent.appendChild(placeholder);
                  }
                }}
              />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-semibold tracking-tight text-foreground">
                PRECERULO
              </span>
              <span className="text-[11px] text-slate-600 dark:text-slate-300">
                Cerros de El Rulo, Millahue y Chillehue · Coinco
              </span>
            </div>
          </Link>
        </div>

        <div className="flex items-center gap-2 sm:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-emerald-200 bg-white/70 text-emerald-900 shadow-sm backdrop-blur hover:bg-white dark:border-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-50"
            aria-label="Abrir menú de navegación"
            onClick={() => setOpen((v) => !v)}
          >
            <span aria-hidden="true">
              {open ? (
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              ) : (
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                >
                  <path d="M4 8h16M4 16h16" />
                </svg>
              )}
            </span>
          </button>
        </div>

        <div className="hidden items-center gap-6 text-sm font-medium sm:flex">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={
                  active
                    ? "rounded-full bg-emerald-100/70 px-3 py-1 text-xs font-medium text-emerald-800 transition-colors dark:bg-emerald-900/40 dark:text-emerald-200 lg:text-sm"
                    : "text-xs font-medium text-slate-600 transition-colors hover:text-emerald-700 dark:text-slate-300 dark:hover:text-emerald-300 lg:text-sm"
                }
              >
                {link.label}
              </Link>
            );
          })}
          <ThemeToggle />
        </div>
      </nav>

      {open && (
        <div className="border-t border-emerald-100 bg-white/95 px-4 pb-4 pt-2 text-sm shadow-md backdrop-blur dark:border-emerald-900/60 dark:bg-surface/98 sm:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={
                    active
                      ? "rounded-lg bg-emerald-100 px-2 py-1.5 text-sm font-medium text-emerald-900 dark:bg-emerald-900/50 dark:text-emerald-50"
                      : "rounded-lg px-2 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-emerald-50 hover:text-emerald-800 dark:text-slate-300 dark:hover:bg-emerald-900/50 dark:hover:text-emerald-50"
                  }
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}


