import fs from "fs";
import path from "path";
import { Button } from "@/components/Button";
import { SectionTitle } from "@/components/SectionTitle";
import { CalendarioAmbiental } from "@/components/CalendarioAmbiental";

type HomeContent = typeof import("../../content/home.json");

async function getHomeContent(): Promise<HomeContent> {
  const filePath = path.join(process.cwd(), "content", "home.json");
  const file = await fs.promises.readFile(filePath, "utf8");
  return JSON.parse(file);
}

export default async function Home() {
  const home = await getHomeContent();

  return (
    <div className="space-y-16 pb-10 pt-4 sm:space-y-20 sm:pb-16 sm:pt-6">
      {/* Live event banner (solo aparece si home.live.isActive === true) */}
      {home.live?.isActive && (
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-500" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600 dark:text-red-400">
              En vivo ahora
            </span>
          </div>
          <SectionTitle
            eyebrow="Transmisión especial"
            title={home.live.title}
            subtitle={home.live.subtitle}
            align="left"
          />
          <div className="overflow-hidden rounded-2xl border border-emerald-100 bg-black shadow-sm dark:border-emerald-900">
            <div className="aspect-video w-full">
              <iframe
              src={`https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(
              home.live.embedId
              )}&show_text=false&autoplay=false`}
              title={home.live.title}
              className="h-full w-full"
                style={{ border: "none", overflow: "hidden" }}
                scrolling="no"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </section>
      )}

      {/* Hero */}
      <section className="grid gap-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-center">
        <div className="space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
            Cerros de El Rulo, Millahue y Chillehue · Coinco, Chile
          </p>
          <h1 className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            {home.hero.title}
          </h1>
          <p className="max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
            {home.hero.subtitle}
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href={home.hero.primaryCtaHref} size="lg">
              {home.hero.primaryCta}
            </Button>
            <Button
              href={home.hero.secondaryCtaHref}
              variant="secondary"
              size="lg"
            >
              {home.hero.secondaryCta}
            </Button>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-emerald-100/60 bg-linear-to-b from-emerald-50/80 via-surface to-surface shadow-sm dark:border-emerald-900/60 dark:from-emerald-950/40">
          <div className="aspect-4/3 w-full bg-[url('/images/hero-cerro.jpg')] bg-cover bg-center" />
          <div className="absolute inset-0 bg-linear-to-t from-black/40 via-black/10 to-transparent mix-blend-multiply" />
          <div className="pointer-events-none absolute inset-x-5 bottom-5 flex flex-col gap-1 text-sm text-emerald-50">
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-emerald-200">
              {home.localities.title}
            </span>
            <p className="text-[13px] text-emerald-50/90">
              {home.localities.items.map((item) => item.name).join(" · ")}
            </p>
          </div>
        </div>
      </section>

      {/* Campaña */}
      <section className="flex flex-col gap-5 rounded-3xl bg-emerald-800 p-6 text-white shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div className="space-y-2">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200">
            {home.campaign.eyebrow}
          </span>
          <h2 className="text-2xl font-bold uppercase tracking-tight sm:text-3xl">
            {home.campaign.title}
          </h2>
          <p className="max-w-2xl text-sm leading-6 text-emerald-50/90 sm:text-base">
            {home.campaign.body}
          </p>
          <p className="inline-block rounded-full bg-amber-400 px-3 py-1 text-xs font-semibold text-amber-950">
            {home.campaign.event}
          </p>
        </div>
        <div className="shrink-0">
          <Button href={home.campaign.href} size="lg" variant="secondary">
            {home.campaign.cta}
          </Button>
        </div>
      </section>

      {/* Calendario ambiental (mes en curso) */}
      <CalendarioAmbiental initialMonth={new Date().getMonth()} initialYear={new Date().getFullYear()} />

      {/* About */}
      <section className="space-y-6">
        <SectionTitle title={home.about.title} subtitle={home.about.body} />
        <div className="grid gap-6 rounded-2xl border border-emerald-100 bg-emerald-50/50 p-6 text-sm text-emerald-950 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-50 sm:grid-cols-2 sm:text-base">
          <div>
            <h3 className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">
              Misión
            </h3>
            <p className="text-sm leading-6 text-emerald-900/90 dark:text-emerald-50/90">
              {home.about.mission}
            </p>
          </div>
          <div>
            <h3 className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">
              Visión
            </h3>
            <p className="text-sm leading-6 text-emerald-900/90 dark:text-emerald-50/90">
              {home.about.vision}
            </p>
          </div>
        </div>
      </section>

      {/* Importance */}
      <section className="space-y-8">
        <SectionTitle
          eyebrow="Ecosistema esclerófilo"
          title={home.importance.title}
          subtitle="El cerro de El Rulo, Millahue y Chillehue es parte de un ecosistema único en el mundo, que resiste sequías y cambios de temperatura, pero que hoy está fuertemente amenazado."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {home.importance.items.map((item) => (
            <article
              key={item.id}
              className="flex flex-col gap-3 rounded-2xl border border-emerald-100 bg-surface p-5 text-sm shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-emerald-900 dark:bg-surface/60"
            >
              <h3 className="text-sm font-semibold tracking-tight text-foreground">
                {item.title}
              </h3>
              <p className="text-sm leading-6 text-muted-foreground">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Risk & Help */}
      <section className="grid gap-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-start">
        <div className="space-y-4 rounded-2xl border border-amber-100 bg-amber-50/70 p-6 text-sm text-amber-950 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-50">
          <SectionTitle
            eyebrow="Qué está en riesgo"
            title={home.risk.title}
            subtitle={home.risk.body}
          />
        </div>

        <div className="space-y-4 rounded-2xl border border-emerald-100 bg-emerald-50/70 p-6 dark:border-emerald-900 dark:bg-emerald-950/40">
          <SectionTitle
            eyebrow="Cómo puedes ayudar"
            title={home.help.title}
            align="left"
          />
          <ul className="grid gap-3 text-sm">
            {home.help.items.map((item) => (
              <li
                key={item.title}
                className="flex items-start justify-between gap-3 rounded-xl bg-surface/80 px-4 py-3 text-sm shadow-sm ring-1 ring-emerald-100/80 dark:bg-surface/40 dark:ring-emerald-900/70"
              >
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {item.description}
                  </p>
                </div>
                <Button href={item.href} variant="ghost" size="sm">
                  Ir
                </Button>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}