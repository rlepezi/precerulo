import { SectionTitle } from "@/components/SectionTitle";
import { Button } from "@/components/Button";

export default function ContactoPage() {
  return (
    <div className="space-y-12 pb-10 pt-2 sm:space-y-16 sm:pb-14 sm:pt-4">
      {/* Header */}
      <SectionTitle
        eyebrow="Contáctanos"
        title="Estamos aquí para ti"
        subtitle="Si tienes preguntas, quieres participar, donar o compartir información sobre el cerro de El Rulo, Millahue y Chillehue, no dudes en contactarnos."
      />

      {/* Formas de contacto */}
      <section className="grid gap-6 md:grid-cols-2">
        <article className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-6 dark:border-emerald-900 dark:bg-emerald-950/40">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-700 text-white dark:bg-emerald-600">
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
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          </div>
          <h3 className="mb-2 text-lg font-semibold text-emerald-950 dark:text-emerald-50">
            Correo electrónico
          </h3>
          <p className="mb-4 text-sm leading-6 text-emerald-900/90 dark:text-emerald-50/90">
            Escríbenos a nuestro correo y te responderemos lo antes posible.
          </p>
          <a
            href="mailto:precerulo@gmail.com"
            className="inline-flex items-center text-sm font-medium text-emerald-700 underline underline-offset-4 hover:text-emerald-800 dark:text-emerald-300 dark:hover:text-emerald-200"
          >
            precerulo@gmail.com →
          </a>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-surface/90 p-6 shadow-sm dark:border-slate-800 dark:bg-surface/40">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-700 text-white dark:bg-slate-600">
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
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
          </div>
          <h3 className="mb-2 text-lg font-semibold">Redes sociales</h3>
          <p className="mb-4 text-sm leading-6 text-muted-foreground">
            Síguenos en Instagram para estar al día con nuestras actividades y noticias.
          </p>
          <a
            href="https://instagram.com/precerulo"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center text-sm font-medium text-emerald-700 underline underline-offset-4 hover:text-emerald-800 dark:text-emerald-300 dark:hover:text-emerald-200"
          >
            @precerulo en Instagram →
          </a>
        </article>
      </section>

      {/* Motivos de contacto */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold">¿Por qué contactarnos?</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl border border-emerald-100 bg-surface/90 p-4 text-sm dark:border-emerald-900 dark:bg-surface/40">
            <h3 className="mb-1 font-semibold">Participar</h3>
            <p className="text-muted-foreground">
              Quieres unirte a nuestras actividades y reuniones comunitarias.
            </p>
          </div>
          <div className="rounded-xl border border-emerald-100 bg-surface/90 p-4 text-sm dark:border-emerald-900 dark:bg-surface/40">
            <h3 className="mb-1 font-semibold">Donar</h3>
            <p className="text-muted-foreground">
              Deseas hacer un aporte económico para apoyar nuestra causa.
            </p>
          </div>
          <div className="rounded-xl border border-emerald-100 bg-surface/90 p-4 text-sm dark:border-emerald-900 dark:bg-surface/40">
            <h3 className="mb-1 font-semibold">Voluntariado</h3>
            <p className="text-muted-foreground">
              Tienes habilidades que puedes aportar a la organización.
            </p>
          </div>
          <div className="rounded-xl border border-emerald-100 bg-surface/90 p-4 text-sm dark:border-emerald-900 dark:bg-surface/40">
            <h3 className="mb-1 font-semibold">Compartir información</h3>
            <p className="text-muted-foreground">
              Tienes historias, fotos o datos sobre el cerro que quieres compartir.
            </p>
          </div>
          <div className="rounded-xl border border-emerald-100 bg-surface/90 p-4 text-sm dark:border-emerald-900 dark:bg-surface/40">
            <h3 className="mb-1 font-semibold">Colaboración</h3>
            <p className="text-muted-foreground">
              Representas una organización o institución interesada en colaborar.
            </p>
          </div>
          <div className="rounded-xl border border-emerald-100 bg-surface/90 p-4 text-sm dark:border-emerald-900 dark:bg-surface/40">
            <h3 className="mb-1 font-semibold">Preguntas</h3>
            <p className="text-muted-foreground">
              Tienes dudas sobre el cerro, la organización o nuestras actividades.
            </p>
          </div>
        </div>
      </section>

      {/* Ubicación */}
      <section className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-8 dark:border-emerald-900 dark:bg-emerald-950/40">
        <h2 className="mb-4 text-xl font-semibold text-emerald-900 dark:text-emerald-50">
          Ubicación
        </h2>
        <p className="mb-2 text-sm leading-6 text-emerald-900/90 dark:text-emerald-50/90">
          <strong>PRECERULO</strong> es una organización comunitaria de las localidades de
          Millahue, El Rulo y Chillehue, en la comuna de <strong>Coinco</strong>, Región de
          O&apos;Higgins, Chile.
        </p>
        <p className="text-sm leading-6 text-emerald-900/90 dark:text-emerald-50/90">
          Nuestras actividades se desarrollan principalmente en estas comunidades rurales y en los
          cerros que protegemos.
        </p>
      </section>

      {/* CTA */}
      <section className="rounded-2xl border border-emerald-100 bg-emerald-700 p-8 text-center text-white dark:border-emerald-900 dark:bg-emerald-800">
        <h2 className="text-2xl font-semibold">¡Esperamos saber de ti!</h2>
        <p className="mt-2 text-sm text-emerald-50/90">
          Tu voz y participación son fundamentales para proteger los cerros de El Rulo, Millahue y
          Chillehue.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button href="mailto:precerulo@gmail.com" size="lg" variant="secondary">
            Enviar correo
          </Button>
          <Button href="/participa" size="lg" variant="secondary">
            Ver formas de participar
          </Button>
        </div>
      </section>
    </div>
  );
}



