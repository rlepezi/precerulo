import { SectionTitle } from "@/components/SectionTitle";
import { Button } from "@/components/Button";

export default function ParticipaPage() {
  return (
    <div className="space-y-12 pb-10 pt-2 sm:space-y-16 sm:pb-14 sm:pt-4">
      {/* Header */}
      <SectionTitle
        eyebrow="Únete a la causa"
        title="Participa en la defensa del cerro"
        subtitle="Tu participación es fundamental para proteger los cerros de El Rulo, Millahue y Chillehue. Cada acción suma en la construcción de un territorio libre y protegido."
      />

      {/* Formas de participar */}
      <section className="space-y-8">
        <div className="grid gap-6 md:grid-cols-2">
          <article
            id="reuniones"
            className="flex flex-col gap-4 rounded-2xl border border-emerald-100 bg-emerald-50/70 p-6 text-sm shadow-sm dark:border-emerald-900 dark:bg-emerald-950/40"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-700 text-white dark:bg-emerald-600">
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-emerald-950 dark:text-emerald-50">
              Reuniones comunitarias
            </h3>
            <p className="leading-6 text-emerald-900/90 dark:text-emerald-50/90">
              Participa en nuestras reuniones mensuales donde planificamos actividades, compartimos
              información sobre el cerro y tomamos decisiones colectivas.
            </p>
            <ul className="space-y-1.5 text-sm text-emerald-800/90 dark:text-emerald-100/90">
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-700 dark:bg-emerald-400" />
                <span>Encuentros mensuales en Millahue, El Rulo o Chillehue</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-700 dark:bg-emerald-400" />
                <span>Planificación de actividades y acciones</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-700 dark:bg-emerald-400" />
                <span>Participación en decisiones organizacionales</span>
              </li>
            </ul>
          </article>

          <article
            id="caminatas"
            className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-surface/90 p-6 text-sm shadow-sm dark:border-slate-800 dark:bg-surface/40"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-700 text-white dark:bg-slate-600">
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold">Caminatas informativas</h3>
            <p className="leading-6 text-muted-foreground">
              Recorre el cerro en nuestras caminatas guiadas donde conocerás su biodiversidad,
              historia y los lugares que estamos protegiendo.
            </p>
            <ul className="space-y-1.5 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                <span>Salidas programadas por temporada</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                <span>Educación sobre flora y fauna nativa</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                <span>Conocimiento del territorio</span>
              </li>
            </ul>
          </article>

          <article
            id="voluntariado"
            className="flex flex-col gap-4 rounded-2xl border border-amber-100 bg-amber-50/70 p-6 text-sm shadow-sm dark:border-amber-900 dark:bg-amber-950/40"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-700 text-white dark:bg-amber-600">
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-amber-950 dark:text-amber-50">
              Voluntariado
            </h3>
            <p className="leading-6 text-amber-900/90 dark:text-amber-50/90">
              Contribuye con tus habilidades y tiempo. Necesitamos apoyo en diversas áreas para
              fortalecer nuestra organización.
            </p>
            <ul className="space-y-1.5 text-sm text-amber-800/90 dark:text-amber-100/90">
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-700 dark:bg-amber-400" />
                <span>Comunicaciones y redes sociales</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-700 dark:bg-amber-400" />
                <span>Diseño gráfico y fotografía</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-700 dark:bg-amber-400" />
                <span>Derecho ambiental y legal</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-700 dark:bg-amber-400" />
                <span>Biología y educación ambiental</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-700 dark:bg-amber-400" />
                <span>Investigación y documentación</span>
              </li>
            </ul>
          </article>

          <article
            id="redes"
            className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-surface/90 p-6 text-sm shadow-sm dark:border-slate-800 dark:bg-surface/40"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-700 text-white dark:bg-slate-600">
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold">Comparte y difunde</h3>
            <p className="leading-6 text-muted-foreground">
              Ayuda a visibilizar nuestra causa compartiendo información sobre el cerro y la
              importancia de protegerlo.
            </p>
            <ul className="space-y-1.5 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                <span>Sigue nuestras redes sociales</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                <span>Comparte nuestras publicaciones</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                <span>Habla del cerro con familia y amigos</span>
              </li>
            </ul>
          </article>
        </div>
      </section>

      {/* CTA */}
      <section className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-8 text-center dark:border-emerald-900 dark:bg-emerald-950/40">
        <h2 className="text-2xl font-semibold text-emerald-900 dark:text-emerald-50">
          ¿Listo para participar?
        </h2>
        <p className="mt-2 text-sm text-emerald-800/90 dark:text-emerald-100/90">
          Contáctanos y te contaremos cómo puedes sumarte a la defensa de los cerros de El Rulo,
          Millahue y Chillehue.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button href="/contacto" size="lg">
            Contáctanos
          </Button>
          <Button href="/donar" variant="secondary" size="lg">
            Donar
          </Button>
        </div>
      </section>
    </div>
  );
}



