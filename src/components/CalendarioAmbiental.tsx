"use client";

import { useEffect, useState } from "react";
import calendario from "../../content/calendario.json";

type Ev = { day: number; name: string; text: string; rule?: string };

const WEEKDAY: Record<string, number> = { sat: 6, mon: 1, fri: 5 };

// Fechas variables: "first-sat", "second-sat", "last-sat", "first-mon", "last-fri"
function resolveDay(ev: Ev, year: number, month: number): number {
  if (!ev.rule) return ev.day;
  const [which, wd] = ev.rule.split("-");
  const target = WEEKDAY[wd];
  if (which === "last") {
    const last = new Date(year, month + 1, 0);
    const diff = (last.getDay() - target + 7) % 7;
    return last.getDate() - diff;
  }
  const first = new Date(year, month, 1);
  const offset = (target - first.getDay() + 7) % 7;
  return 1 + offset + (which === "second" ? 7 : 0);
}

function todayInChile() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Santiago",
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(new Date());
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  return { year: get("year"), month: get("month") - 1, day: get("day") };
}

export function CalendarioAmbiental({ initialMonth, initialYear }: { initialMonth: number; initialYear: number }) {
  const [today, setToday] = useState({ year: initialYear, month: initialMonth, day: 0 });
  const [view, setView] = useState(initialMonth);

  useEffect(() => {
    const t = todayInChile();
    setToday(t);
    setView(t.month);
  }, []);

  const m = calendario.months[view];
  const year = today.year;
  const isCurrent = view === today.month;
  const events = (m.events as Ev[])
    .map((ev) => ({ ...ev, date: resolveDay(ev, year, view) }))
    .sort((a, b) => a.date - b.date);
  const next = isCurrent ? events.find((ev) => ev.date >= today.day) : undefined;

  return (
    <section className="space-y-6 rounded-3xl border border-emerald-100 bg-surface p-6 shadow-sm dark:border-emerald-900 dark:bg-surface/60 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
            {calendario.eyebrow} · {isCurrent ? "Este mes" : m.name}
          </span>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {m.name}: {m.theme}
          </h2>
          <p className="text-sm text-muted-foreground">{m.subtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Mes anterior"
            onClick={() => setView((v) => (v + 11) % 12)}
            className="h-9 w-9 rounded-full border border-emerald-200 text-emerald-800 hover:bg-emerald-50 dark:border-emerald-800 dark:text-emerald-200 dark:hover:bg-emerald-900/40"
          >
            ←
          </button>
          {!isCurrent && (
            <button
              type="button"
              onClick={() => setView(today.month)}
              className="rounded-full px-3 py-1.5 text-xs font-medium text-emerald-700 underline underline-offset-4 dark:text-emerald-300"
            >
              Mes actual
            </button>
          )}
          <button
            type="button"
            aria-label="Mes siguiente"
            onClick={() => setView((v) => (v + 1) % 12)}
            className="h-9 w-9 rounded-full border border-emerald-200 text-emerald-800 hover:bg-emerald-50 dark:border-emerald-800 dark:text-emerald-200 dark:hover:bg-emerald-900/40"
          >
            →
          </button>
        </div>
      </div>

      <blockquote className="border-l-4 border-emerald-600 pl-4 text-lg font-semibold text-emerald-900 dark:text-emerald-200">
        «{m.highlight}»
      </blockquote>

      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((ev) => {
          const past = isCurrent && today.day > 0 && ev.date < today.day;
          const isNext = next && ev.name === next.name && ev.date === next.date;
          return (
            <li
              key={ev.name}
              className={`flex gap-3 rounded-2xl border p-4 text-sm ${
                isNext
                  ? "border-amber-300 bg-amber-50 dark:border-amber-700 dark:bg-amber-950/40"
                  : "border-emerald-100 bg-emerald-50/60 dark:border-emerald-900 dark:bg-emerald-950/30"
              } ${past ? "opacity-60" : ""}`}
            >
              <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl bg-emerald-700 text-white">
                <span className="text-lg font-bold leading-none">{ev.date}</span>
                <span className="text-[10px] uppercase">{m.name.slice(0, 3)}</span>
              </div>
              <div className="space-y-1">
                {isNext && (
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-amber-700 dark:text-amber-300">
                    {ev.date === today.day ? "Hoy" : "Próxima fecha"}
                  </span>
                )}
                <p className="font-semibold text-foreground">{ev.name}</p>
                <p className="leading-6 text-muted-foreground">{ev.text}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
