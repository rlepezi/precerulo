import { SectionTitle } from "@/components/SectionTitle";
import { Button } from "@/components/Button";

export default function DonarPage() {
  return (
    <div className="space-y-12 pb-10 pt-2 sm:space-y-16 sm:pb-14 sm:pt-4">
      {/* Header */}
      <SectionTitle
        eyebrow="Apoya la causa"
        title="Donar a PRECERULO"
        subtitle="Hoy una de nuestras principales necesidades es financiar la defensa judicial del cerro. Tu aporte voluntario, por pequeño que parezca, nos permite seguir protegiendo los cerros de El Rulo, Millahue y Chillehue. No hay monto mínimo ni obligación: valoramos cualquier gesto de apoyo."
      />

      {/* Prioridad actual */}
      <section className="space-y-4 rounded-2xl border border-amber-200 bg-amber-50/80 p-6 dark:border-amber-900 dark:bg-amber-950/40 sm:p-8">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700 dark:text-amber-300">
          Prioridad actual
        </span>
        <h2 className="text-2xl font-semibold text-amber-950 dark:text-amber-50">
          Defensa judicial del cerro
        </h2>
        <p className="max-w-3xl text-sm leading-6 text-amber-900/90 dark:text-amber-50/90 sm:text-base">
          Nuestra organización enfrenta procesos judiciales relacionados con la defensa del cerro.
          Hemos debido contratar a una abogada que nos represente y asesore, lo que implica gastos
          permanentes. Los fondos reunidos se destinan a:
        </p>
        <ul className="grid gap-2 text-sm text-amber-950 dark:text-amber-50 sm:grid-cols-2">
          <li>• Honorarios y servicios profesionales de nuestra abogada.</li>
          <li>• Gastos asociados a los procesos judiciales.</li>
          <li>• Asesorías y gestiones para respaldar nuestra defensa.</li>
          <li>• Otros gastos de actividades y labores de conservación.</li>
        </ul>
        <Button href="/el-cerro-es-de-todos" variant="secondary" size="sm">
          Conoce la campaña “El cerro es de todos”
        </Button>
      </section>

      {/* Por qué donar */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold">¿En qué se utilizan las donaciones?</h2>
        <div className="grid gap-5 md:grid-cols-2">
          <article className="flex flex-col gap-3 rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5 text-sm shadow-sm dark:border-emerald-900 dark:bg-emerald-950/40">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-700 text-white dark:bg-emerald-600">
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </div>
            <h3 className="font-semibold text-emerald-950 dark:text-emerald-50">
              Educación ambiental
            </h3>
            <p className="leading-6 text-emerald-900/90 dark:text-emerald-50/90">
              Materiales educativos, charlas comunitarias y actividades para dar a conocer la
              importancia del ecosistema esclerófilo.
            </p>
          </article>

          <article className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-surface/90 p-5 text-sm shadow-sm dark:border-slate-800 dark:bg-surface/40">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-700 text-white dark:bg-slate-600">
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <h3 className="font-semibold">Investigación y documentación</h3>
            <p className="leading-6 text-muted-foreground">
              Estudios sobre biodiversidad, documentación histórica y levantamiento de información
              sobre el territorio para fortalecer nuestra defensa.
            </p>
          </article>

          <article className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-surface/90 p-5 text-sm shadow-sm dark:border-slate-800 dark:bg-surface/40">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-700 text-white dark:bg-slate-600">
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
            <h3 className="font-semibold">Actividades comunitarias</h3>
            <p className="leading-6 text-muted-foreground">
              Organización de caminatas, reuniones y encuentros que fortalecen la organización
              comunitaria.
            </p>
          </article>

          <article className="flex flex-col gap-3 rounded-2xl border border-amber-100 bg-amber-50/70 p-5 text-sm shadow-sm dark:border-amber-900 dark:bg-amber-950/40">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-700 text-white dark:bg-amber-600">
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"
                />
              </svg>
            </div>
            <h3 className="font-semibold text-amber-950 dark:text-amber-50">Asesoría legal</h3>
            <p className="leading-6 text-amber-900/90 dark:text-amber-50/90">
              Honorarios de nuestra abogada y gastos de los procesos judiciales que enfrentamos en
              defensa del cerro. Es hoy nuestra principal necesidad.
            </p>
          </article>
        </div>
      </section>

      {/* Cómo donar */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold">Formas de donar</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-6 dark:border-emerald-900 dark:bg-emerald-950/40">
            <h3 className="mb-3 text-lg font-semibold text-emerald-950 dark:text-emerald-50">
              Transferencia bancaria
            </h3>
            <p className="mb-4 text-sm leading-6 text-emerald-900/90 dark:text-emerald-50/90">
              Puedes realizar una transferencia directa a nuestra cuenta. Contáctanos para obtener
              los datos bancarios.
            </p>
            <Button href="/contacto" variant="secondary" size="sm">
              Solicitar datos
            </Button>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-surface/90 p-6 shadow-sm dark:border-slate-800 dark:bg-surface/40">
            <h3 className="mb-3 text-lg font-semibold">Eventos y actividades</h3>
            <p className="mb-4 text-sm leading-6 text-muted-foreground">
              Participa en nuestras actividades de recaudación: bingos, rifas, colectas, domaduras
              y nuestra fiesta bailable a beneficio del 6 de febrero.
            </p>
            <Button href="/participa" variant="secondary" size="sm">
              Ver actividades
            </Button>
          </div>
        </div>
      </section>

      {/* Transparencia */}
      <section className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-8 dark:border-emerald-900 dark:bg-emerald-950/40">
        <h2 className="mb-4 text-xl font-semibold text-emerald-900 dark:text-emerald-50">
          Transparencia
        </h2>
        <p className="text-sm leading-6 text-emerald-900/90 dark:text-emerald-50/90">
          PRECERULO es una ONG sin fines de lucro. Todas las donaciones se destinan exclusivamente a
          la defensa y protección del cerro y no generan beneficios económicos individuales.
          Asumimos públicamente el compromiso de informar y dar cuenta de los gastos en que
          vayamos incurriendo. La confianza se construye con hechos y con cuentas claras.
        </p>
      </section>

      {/* CTA */}
      <section className="rounded-2xl border border-emerald-100 bg-emerald-700 p-8 text-center text-white dark:border-emerald-900 dark:bg-emerald-800">
        <h2 className="text-2xl font-semibold">Tu apoyo hace la diferencia</h2>
        <p className="mt-2 text-sm text-emerald-50/90">
          Cada aporte, por pequeño que sea, nos acerca más a proteger los cerros de El Rulo,
          Millahue y Chillehue para las generaciones futuras.
        </p>
        <div className="mt-6">
          <Button href="/contacto" size="lg" variant="secondary">
            Contáctanos para donar
          </Button>
        </div>
      </section>
    </div>
  );
}



