import fs from "fs";
import path from "path";
import { SectionTitle } from "@/components/SectionTitle";
import { ImageGallery } from "@/components/ImageGallery";
import { BiodiversidadCatalogo } from "@/components/BiodiversidadCatalogo";

type EcosistemaContent = typeof import("../../../content/ecosistema.json");

async function getEcosistemaContent(): Promise<EcosistemaContent> {
  const filePath = path.join(process.cwd(), "content", "ecosistema.json");
  const file = await fs.promises.readFile(filePath, "utf8");
  return JSON.parse(file);
}

export default async function EcosistemaPage() {
  const ecosistema = await getEcosistemaContent();

  return (
    <div className="space-y-12 pb-10 pt-2 sm:space-y-16 sm:pb-14 sm:pt-4">
      {/* Intro */}
      <section className="space-y-6">
        <SectionTitle
          eyebrow="Ecosistema esclerófilo"
          title={ecosistema.intro.title}
          subtitle={ecosistema.intro.summary}
        />
        <div className="grid gap-6 rounded-2xl border border-emerald-100 bg-surface/90 p-6 text-sm shadow-sm dark:border-emerald-900 dark:bg-surface/40 sm:grid-cols-2 sm:text-base">
          <div className="space-y-2">
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">
              ¿Qué es el bosque esclerófilo?
            </h3>
            <p className="leading-7 text-muted-foreground">
              {ecosistema.intro.whatIs}
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">
              ¿Por qué es tan frágil?
            </h3>
            <p className="leading-7 text-muted-foreground">
              {ecosistema.intro.whyFragile}
            </p>
          </div>
        </div>
      </section>

      {/* Flora */}
      <section className="space-y-6">
        <SectionTitle
          eyebrow="Flora nativa"
          title={ecosistema.flora.title}
          subtitle={ecosistema.flora.description}
        />
        <div className="grid gap-5 md:grid-cols-2">
          {ecosistema.flora.items.map((item) => (
            <article
              key={item.id}
              className="flex flex-col gap-2 rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5 text-sm text-emerald-950 shadow-sm dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-50"
            >
              <header className="flex items-baseline justify-between gap-2">
                <div>
                  <h3 className="font-semibold tracking-tight">
                    {item.name}
                  </h3>
                  <p className="text-xs italic text-emerald-900/70 dark:text-emerald-100/80">
                    {item.latinName}
                  </p>
                </div>
                <span className="rounded-full bg-emerald-900/5 px-2 py-0.5 text-xs font-medium uppercase tracking-[0.16em] text-emerald-900/80 dark:bg-emerald-100/10 dark:text-emerald-100">
                  {item.category}
                </span>
              </header>
              <p className="text-sm leading-6 text-emerald-900/90 dark:text-emerald-50/90">
                {item.description}
              </p>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-emerald-800/80 dark:text-emerald-200/80">
                {item.status}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Fauna */}
      <section className="space-y-6">
        <SectionTitle
          eyebrow="Fauna del cerro"
          title={ecosistema.fauna.title}
          subtitle={ecosistema.fauna.description}
        />
        <div className="grid gap-5 md:grid-cols-2">
          {ecosistema.fauna.items.map((item) => (
            <article
              key={item.id}
              className="flex flex-col gap-2 rounded-2xl border border-slate-200 bg-surface/90 p-5 text-sm text-slate-900 shadow-sm dark:border-slate-800 dark:bg-surface/40 dark:text-slate-50"
            >
              <header className="flex items-baseline justify-between gap-2">
                <div>
                  <h3 className="font-semibold tracking-tight">
                    {item.name}
                  </h3>
                  <p className="text-xs italic text-slate-700/80 dark:text-slate-200/90">
                    {item.latinName}
                  </p>
                </div>
                <span className="rounded-full bg-slate-900/5 px-2 py-0.5 text-xs font-medium uppercase tracking-[0.16em] text-slate-900/80 dark:bg-slate-100/10 dark:text-slate-100">
                  {item.category}
                </span>
              </header>
              <p className="text-sm leading-6 text-slate-800/90 dark:text-slate-100/90">
                {item.description}
              </p>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-emerald-700/90 dark:text-emerald-300/90">
                {item.status}
              </p>
              {item.images && item.images.length > 0 && (
                <div className="mt-4">
                  <ImageGallery images={item.images} />
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Insectos */}
      {ecosistema.insectos && (
        <section className="space-y-6">
          <SectionTitle
            eyebrow="Insectos del cerro"
            title={ecosistema.insectos.title}
            subtitle={ecosistema.insectos.description}
          />
          <div className="grid gap-5 md:grid-cols-2">
            {ecosistema.insectos.items.map((item) => (
              <article
                key={item.id}
                className="flex flex-col gap-2 rounded-2xl border border-amber-100 bg-amber-50/70 p-5 text-sm text-amber-950 shadow-sm dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-50"
              >
                <header className="flex items-baseline justify-between gap-2">
                  <div>
                    <h3 className="font-semibold tracking-tight">
                      {item.name}
                    </h3>
                    <p className="text-xs italic text-amber-900/70 dark:text-amber-100/80">
                      {item.latinName}
                    </p>
                  </div>
                  <span className="rounded-full bg-amber-900/5 px-2 py-0.5 text-xs font-medium uppercase tracking-[0.16em] text-amber-900/80 dark:bg-amber-100/10 dark:text-amber-100">
                    {item.category}
                  </span>
                </header>
                <p className="text-sm leading-6 text-amber-900/90 dark:text-amber-50/90">
                  {item.description}
                </p>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-amber-800/80 dark:text-amber-200/80">
                  {item.status}
                </p>
                {item.images && item.images.length > 0 && (
                  <div className="mt-4">
                    <ImageGallery images={item.images} />
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      <BiodiversidadCatalogo />
    </div>
  );
}



