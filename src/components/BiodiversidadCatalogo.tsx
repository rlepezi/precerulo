import data from "../../content/biodiversidad.json";
import { SectionTitle } from "@/components/SectionTitle";

type Item = {
  name: string;
  latinName: string;
  origin: string;
  description: string;
  conservation?: string;
  publish?: boolean;
  note?: string;
};

const tones: Record<string, string> = {
  emerald: "border-emerald-100 bg-emerald-50/70 dark:border-emerald-900 dark:bg-emerald-950/40",
  slate: "border-slate-200 bg-surface/90 dark:border-slate-800 dark:bg-surface/40",
  amber: "border-amber-100 bg-amber-50/70 dark:border-amber-900 dark:bg-amber-950/40",
  rose: "border-rose-100 bg-rose-50/70 dark:border-rose-900 dark:bg-rose-950/30",
};

const originBadge: Record<string, string> = {
  "Endémica de Chile": "bg-emerald-700 text-white",
  Nativa: "bg-emerald-100 text-emerald-900 dark:bg-emerald-900/60 dark:text-emerald-50",
  Introducida: "bg-rose-100 text-rose-900 dark:bg-rose-900/60 dark:text-rose-50",
};

function SpeciesCard({ item, tone }: { item: Item; tone: string }) {
  return (
    <article className={`flex flex-col gap-2 rounded-2xl border p-4 text-sm shadow-sm ${tones[tone]}`}>
      <header>
        <h4 className="font-semibold tracking-tight text-foreground">{item.name}</h4>
        <p className="text-xs italic text-muted-foreground">{item.latinName}</p>
      </header>
      <div className="flex flex-wrap gap-1.5">
        <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${originBadge[item.origin] ?? ""}`}>
          {item.origin}
        </span>
        {item.conservation && (
          <span className="rounded-full bg-amber-400 px-2 py-0.5 text-[11px] font-semibold text-amber-950">
            {item.conservation}
          </span>
        )}
      </div>
      <p className="text-sm leading-6 text-slate-700 dark:text-slate-200">{item.description}</p>
    </article>
  );
}

export function BiodiversidadCatalogo() {
  const sections = Array.from(new Set(data.groups.map((g) => g.section)));
  const counts = data.groups.flatMap((g) => g.items as Item[]).filter((i) => i.publish !== false);
  const endemic = counts.filter((i) => i.origin === "Endémica de Chile").length;

  return (
    <section id="catalogo" className="scroll-mt-24 space-y-12">
      <div className="space-y-4">
        <SectionTitle
          eyebrow={data.intro.eyebrow}
          title={data.intro.title}
          subtitle={data.intro.subtitle}
        />
        <p className="text-sm text-muted-foreground">
          {counts.length} especies registradas, {endemic} de ellas endémicas de Chile (no existen en
          ningún otro lugar del mundo).
        </p>
      </div>

      {sections.map((section) => (
        <div key={section} className="space-y-8">
          <h2 className="border-b border-emerald-100 pb-2 text-2xl font-semibold tracking-tight text-foreground dark:border-emerald-900">
            {section}
          </h2>
          {data.groups
            .filter((g) => g.section === section)
            .map((g) => {
              const items = (g.items as Item[]).filter((i) => i.publish !== false);
              if (items.length === 0) return null;
              return (
                <div key={g.id} className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground">{g.title}</h3>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((item) => (
                      <SpeciesCard key={item.name} item={item} tone={g.tone} />
                    ))}
                  </div>
                </div>
              );
            })}
        </div>
      ))}

      {data.sitios.publish && (
        <div className="space-y-4">
          <SectionTitle title={data.sitios.title} subtitle={data.sitios.subtitle} />
          <div className="grid gap-4 sm:grid-cols-2">
            {data.sitios.items.map((s) => (
              <article key={s.name} className={`rounded-2xl border p-5 ${tones.slate}`}>
                <h4 className="font-semibold text-foreground">{s.name}</h4>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{s.description}</p>
              </article>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-4 rounded-2xl border border-amber-200 bg-amber-50/80 p-6 dark:border-amber-900 dark:bg-amber-950/40 sm:p-8">
        <SectionTitle eyebrow="Amenazas" title={data.amenazas.title} subtitle={data.amenazas.subtitle} />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {data.amenazas.items.map((a) => (
            <article key={a.name} className="rounded-xl bg-white/70 p-4 dark:bg-black/20">
              <h4 className="font-semibold text-amber-950 dark:text-amber-50">{a.name}</h4>
              <p className="mt-1 text-sm leading-6 text-amber-900/90 dark:text-amber-50/90">{a.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
