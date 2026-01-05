import fs from "fs";
import path from "path";
import Link from "next/link";
import { SectionTitle } from "@/components/SectionTitle";

type CasosList = typeof import("../../../content/casos.json");

async function getCasos(): Promise<CasosList> {
  const filePath = path.join(process.cwd(), "content", "casos.json");
  const file = await fs.promises.readFile(filePath, "utf8");
  return JSON.parse(file);
}

export default async function CasosPage() {
  const casos = await getCasos();

  return (
    <div className="space-y-8 pb-10 pt-2 sm:space-y-12 sm:pb-14 sm:pt-4">
      <SectionTitle
        eyebrow="Experiencias de otros territorios"
        title="Casos que inspiran la defensa del cerro de El Rulo, Millahue y Chillehue"
        subtitle="Recopilamos ejemplos de cerros y quebradas en distintas comunas de Chile donde ONGs y organizaciones comunitarias han impulsado su protección."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {casos.map((caso) => (
          <article
            key={caso.slug}
            className="flex h-full flex-col justify-between rounded-2xl border border-emerald-100 bg-surface/90 p-5 text-sm shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-emerald-900 dark:bg-surface/40"
          >
            <div className="space-y-3">
              <div className="text-xs font-medium uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">
                {caso.location}
              </div>
              <h2 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
                {caso.title}
              </h2>
              <p className="text-sm leading-6 text-muted-foreground">
                {caso.summary}
              </p>
              {caso.tags && (
                <ul className="mt-1 flex flex-wrap gap-1.5">
                  {caso.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-800 ring-1 ring-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-200 dark:ring-emerald-900"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="mt-4">
              <Link
                href={caso.readMorePath}
                className="inline-flex items-center text-sm font-medium text-emerald-700 underline underline-offset-4 hover:text-emerald-800 dark:text-emerald-300 dark:hover:text-emerald-200"
              >
                Leer caso completo
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}


