import type { Metadata } from "next";
import campana from "../../../content/campana.json";
import { Button } from "@/components/Button";
import { SectionTitle } from "@/components/SectionTitle";

export const metadata: Metadata = {
  title: "El cerro es de todos",
  description:
    "Campaña comunitaria de PRECERULO: qué está pasando con el cerro, qué podríamos perder, en qué usamos los recursos y cómo puedes ayudar a financiar su defensa.",
};

function Paragraphs({ items }: { items: string[] }) {
  return (
    <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-200 sm:text-base">
      {items.map((p) => (
        <p key={p.slice(0, 40)}>{p}</p>
      ))}
    </div>
  );
}

export default function CampanaPage() {
  const c = campana;
  const costs = c.costs.items.filter((i) => i.value);
  const isExternal = (href: string) => href.startsWith("http");

  return (
    <div className="space-y-14 pb-10 pt-2 sm:space-y-20 sm:pb-16 sm:pt-4">
      {/* Intro */}
      <section className="overflow-hidden rounded-3xl border border-emerald-100 bg-emerald-800 text-white shadow-sm dark:border-emerald-900">
        <div className="grid md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div className="space-y-5 p-7 sm:p-10">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200">
              {c.intro.eyebrow}
            </span>
            <h1 className="text-4xl font-semibold uppercase tracking-tight sm:text-5xl">
              {c.intro.title}
            </h1>
            <p className="text-lg text-emerald-50/90">{c.intro.subtitle}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button href="/donar" size="lg" variant="secondary">
                Quiero aportar
              </Button>
              {c.event.show && (
                <a
                  href="#fiesta"
                  className="inline-flex items-center rounded-full px-5 py-2.5 text-sm font-medium text-white underline underline-offset-4 hover:text-emerald-100"
                >
                  Fiesta del {c.event.date} →
                </a>
              )}
            </div>
          </div>
          <div className="min-h-56 bg-[url('/images/hero-cerro.jpg')] bg-cover bg-center" />
        </div>
      </section>

      <section className="max-w-3xl space-y-5">
        <Paragraphs items={c.intro.body} />
        <p className="text-base font-semibold text-emerald-900 dark:text-emerald-200 sm:text-lg">
          {c.intro.highlight}
        </p>
      </section>

      {/* Situación */}
      <section className="space-y-5 rounded-2xl border border-amber-100 bg-amber-50/70 p-6 dark:border-amber-900 dark:bg-amber-950/40 sm:p-8">
        <SectionTitle eyebrow="La situación" title={c.situation.title} />
        <div className="max-w-3xl space-y-5">
          <Paragraphs items={c.situation.body} />
          <p className="rounded-xl bg-white/70 p-4 text-sm font-medium leading-6 text-amber-950 dark:bg-black/20 dark:text-amber-50">
            {c.situation.note}
          </p>
        </div>
      </section>

      {/* Qué podríamos perder */}
      <section className="space-y-8">
        <SectionTitle
          eyebrow="Lo que está en juego"
          title={c.loss.title}
          subtitle={c.loss.intro}
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {c.loss.items.map((item) => (
            <article
              key={item.title}
              className="flex flex-col gap-2 rounded-2xl border border-emerald-100 bg-surface p-5 shadow-sm dark:border-emerald-900 dark:bg-surface/60"
            >
              <h3 className="text-sm font-semibold text-foreground">{item.title}</h3>
              <p className="text-sm leading-6 text-muted-foreground">{item.description}</p>
            </article>
          ))}
        </div>
        <p className="max-w-3xl text-base font-semibold text-emerald-900 dark:text-emerald-200 sm:text-lg">
          {c.loss.closing}
        </p>
      </section>

      {/* Nuestra labor + uso de recursos */}
      <section className="grid gap-8 md:grid-cols-2 md:items-start">
        <div className="space-y-5">
          <SectionTitle eyebrow="Nuestra labor" title={c.work.title} />
          <Paragraphs items={c.work.body} />
          <p className="border-l-4 border-emerald-600 pl-4 text-base font-semibold text-emerald-900 dark:text-emerald-200">
            {c.work.highlight}
          </p>
        </div>
        <div className="space-y-5 rounded-2xl border border-emerald-100 bg-emerald-50/70 p-6 dark:border-emerald-900 dark:bg-emerald-950/40 sm:p-8">
          <SectionTitle eyebrow="Transparencia" title={c.funds.title} />
          <ul className="space-y-3 text-sm leading-6 text-emerald-950 dark:text-emerald-50">
            {c.funds.items.map((i) => (
              <li key={i} className="flex gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-emerald-600" />
                <span>{i}</span>
              </li>
            ))}
          </ul>
          <p className="text-sm leading-6 text-emerald-900/90 dark:text-emerald-50/90">
            {c.funds.commitment}
          </p>
        </div>
      </section>

      {/* Cifras (se muestran solo cuando hay datos reales) */}
      {c.costs.show && costs.length > 0 && (
        <section className="space-y-6">
          <SectionTitle
            eyebrow="Cuentas claras"
            title={c.costs.title}
            subtitle={c.costs.updated ? `Actualizado: ${c.costs.updated}` : undefined}
          />
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {costs.map((i) => (
              <div
                key={i.label}
                className="rounded-2xl border border-emerald-100 bg-surface p-5 shadow-sm dark:border-emerald-900 dark:bg-surface/60"
              >
                <dt className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
                  {i.label}
                </dt>
                <dd className="mt-2 text-2xl font-semibold text-foreground">{i.value}</dd>
              </div>
            ))}
          </dl>
          <p className="font-semibold text-emerald-900 dark:text-emerald-200">{c.costs.footer}</p>
        </section>
      )}

      {/* Comunidad */}
      <section className="max-w-3xl space-y-5">
        <SectionTitle eyebrow="Un compromiso compartido" title={c.community.title} />
        <Paragraphs items={c.community.body} />
      </section>

      {/* Cómo ayudar */}
      <section className="space-y-8">
        <SectionTitle eyebrow="Súmate" title={c.help.title} />
        <div className="grid gap-5 md:grid-cols-3">
          {c.help.items.map((item) => (
            <article
              key={item.title}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-emerald-100 bg-emerald-50/70 p-6 dark:border-emerald-900 dark:bg-emerald-950/40"
            >
              <div className="space-y-2">
                <h3 className="font-semibold text-emerald-950 dark:text-emerald-50">{item.title}</h3>
                <p className="text-sm leading-6 text-emerald-900/90 dark:text-emerald-50/90">
                  {item.description}
                </p>
              </div>
              {isExternal(item.href) ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-emerald-700 underline underline-offset-4 dark:text-emerald-300"
                >
                  {item.cta} →
                </a>
              ) : (
                <Button href={item.href} variant="secondary" size="sm">
                  {item.cta}
                </Button>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Evento */}
      {c.event.show && (
        <section
          id="fiesta"
          className="scroll-mt-24 rounded-3xl border border-amber-200 bg-amber-400 p-7 text-amber-950 shadow-sm sm:p-10"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em]">{c.event.eyebrow}</span>
          <h2 className="mt-2 text-3xl font-bold uppercase tracking-tight sm:text-4xl">
            {c.event.title}
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 sm:text-base">{c.event.description}</p>
          <dl className="mt-6 grid max-w-xl gap-3 sm:grid-cols-3">
            {[
              { k: "Fecha", v: c.event.date },
              { k: "Lugar", v: c.event.place || c.event.pending },
              { k: "Hora", v: c.event.time || c.event.pending },
            ].map((d) => (
              <div key={d.k} className="rounded-xl bg-white/60 px-4 py-3">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.16em]">{d.k}</dt>
                <dd className="mt-1 font-semibold">{d.v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-lg font-semibold">{c.event.invite}</p>
        </section>
      )}

      {/* Reflexión */}
      <section className="mx-auto max-w-3xl space-y-5 text-center">
        <SectionTitle title={c.reflection.title} align="center" />
        <div className="text-left sm:text-center">
          <Paragraphs items={c.reflection.body} />
        </div>
        <p className="text-lg font-semibold text-emerald-900 dark:text-emerald-200">
          {c.reflection.closing}
        </p>
        <p className="text-sm italic text-muted-foreground">{c.reflection.signature}</p>
        <div className="pt-2">
          <Button href="/donar" size="lg">
            Ayúdanos a protegerlo
          </Button>
        </div>
      </section>
    </div>
  );
}
