import { SectionTitle } from "@/components/SectionTitle";

export default function GaleriaPage() {
  return (
    <div className="space-y-12 pb-10 pt-2 sm:space-y-16 sm:pb-14 sm:pt-4">
      <SectionTitle
        eyebrow="Imágenes del territorio"
        title="Galería"
        subtitle="En construcción: Próximamente compartiremos fotografías del cerro de El Rulo, Millahue y Chillehue, su biodiversidad, actividades comunitarias y paisajes que queremos proteger."
      />

      <div className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-12 text-center dark:border-emerald-900 dark:bg-emerald-950/40">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-700/10 dark:bg-emerald-600/20">
          <svg
            className="h-10 w-10 text-emerald-700 dark:text-emerald-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
            />
          </svg>
        </div>
        <h2 className="mb-3 text-xl font-semibold text-emerald-900 dark:text-emerald-50">
          Galería en construcción
        </h2>
        <p className="mx-auto max-w-md text-sm text-emerald-800/90 dark:text-emerald-100/90">
          Estamos recopilando imágenes del cerro, su flora, fauna y las actividades comunitarias.
          Si tienes fotografías que quieras compartir, contáctanos.
        </p>
        <div className="mt-6">
          <a
            href="/contacto"
            className="inline-flex items-center rounded-lg bg-emerald-700 px-6 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-700"
          >
            Compartir imágenes
          </a>
        </div>
      </div>

      {/* Secciones planificadas */}
      <section className="space-y-6">
        <h2 className="text-xl font-semibold">Próximamente verás</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-emerald-100 bg-surface/90 p-4 text-center dark:border-emerald-900 dark:bg-surface/40">
            <h3 className="text-sm font-semibold">Flora nativa</h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Quillay, peumo, litre y otras especies
            </p>
          </div>
          <div className="rounded-xl border border-emerald-100 bg-surface/90 p-4 text-center dark:border-emerald-900 dark:bg-surface/40">
            <h3 className="text-sm font-semibold">Fauna silvestre</h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Zorros, aves y reptiles del cerro
            </p>
          </div>
          <div className="rounded-xl border border-emerald-100 bg-surface/90 p-4 text-center dark:border-emerald-900 dark:bg-surface/40">
            <h3 className="text-sm font-semibold">Paisajes</h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Vistas y miradores naturales
            </p>
          </div>
          <div className="rounded-xl border border-emerald-100 bg-surface/90 p-4 text-center dark:border-emerald-900 dark:bg-surface/40">
            <h3 className="text-sm font-semibold">Comunidad</h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Actividades y encuentros
            </p>
          </div>
          <div className="rounded-xl border border-emerald-100 bg-surface/90 p-4 text-center dark:border-emerald-900 dark:bg-surface/40">
            <h3 className="text-sm font-semibold">Caminatas</h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Recorridos por el cerro
            </p>
          </div>
          <div className="rounded-xl border border-emerald-100 bg-surface/90 p-4 text-center dark:border-emerald-900 dark:bg-surface/40">
            <h3 className="text-sm font-semibold">Educación</h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Charlas y actividades educativas
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}



