import { getMarkdownBySlug } from "@/lib/md";
import { SectionTitle } from "@/components/SectionTitle";
import { Button } from "@/components/Button";

export default async function HistoriaPage() {
  const post = await getMarkdownBySlug("", "historia");

  if (!post) {
    return (
      <div className="py-10 text-sm text-muted-foreground">
        No se encontró el contenido de historia.
      </div>
    );
  }

  return (
    <div className="space-y-16 pb-10 pt-2 sm:space-y-20 sm:pb-14 sm:pt-4">
      {/* Header */}
      <section className="space-y-6">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
            Memoria del territorio
          </p>
          <h1 className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            {post.frontMatter.title}
          </h1>
          <p className="max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg">
            {post.frontMatter.description}
          </p>
        </div>
      </section>

      {/* Introducción destacada */}
      <section className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-8 dark:border-emerald-900 dark:bg-emerald-950/40">
        <p className="text-base leading-7 text-emerald-900/90 dark:text-emerald-50/90 sm:text-lg">
          El cerro de <strong>El Rulo</strong> no es solo un paisaje: es un símbolo vivo de identidad para quienes han crecido, trabajado y convivido en Millahue, El Rulo y Chillehue. Antes que existieran caminos, subdivisiones o maquinaria pesada, este cerro ya era <strong>un espacio de vida</strong>, un punto de encuentro, un lugar de tránsito y un refugio natural para generaciones de familias campesinas.
        </p>
        <p className="mt-4 text-sm leading-6 text-emerald-800/90 dark:text-emerald-100/90">
          Este documento reúne <strong>recuerdos, hitos, nombres y relatos</strong>, como una primera piedra para la reconstrucción de la memoria comunitaria. La historia del cerro se sigue escribiendo día a día.
        </p>
      </section>

      {/* Uso ancestral */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-700 text-white dark:bg-emerald-600">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
            </svg>
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">Uso ancestral y vida campesina</h2>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-emerald-100 bg-surface/90 p-6 dark:border-emerald-900 dark:bg-surface/40">
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">
              Actividades tradicionales
            </h3>
            <ul className="space-y-2.5 text-sm leading-6 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                <span>Pastoreo de animales en invierno y primavera</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                <span>Recolección de leña seca y materiales esenciales para la vida rural</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                <span>Caminos de conexión entre casas, sectores y comunidades</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                <span>Extracción de piedra para construcción local (antigua cantera)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                <span>Punto de encuentro, celebraciones y juegos infantiles</span>
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-surface/90 p-6 dark:border-slate-800 dark:bg-surface/40">
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-slate-700 dark:text-slate-300">
              Lugares que guardan memoria
            </h3>
            <p className="mb-4 text-sm leading-6 text-muted-foreground">
              Estos lugares del cerro forman parte del imaginario colectivo del territorio:
            </p>
            <div className="grid grid-cols-2 gap-2 text-sm">
              {["La cantera", "El cementerio del cólera", "El cordón de Guacarhue", "La cascada", "Las placetas", "El Llano Los Toros", "La Loma de Don Gualo"].map((lugar) => (
                <div key={lugar} className="rounded-lg bg-emerald-50/50 px-3 py-2 text-xs font-medium text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-50">
                  {lugar}
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs leading-5 text-muted-foreground">
              Cada uno contiene historias de trabajo, tránsito, rituales familiares y vida comunitaria.
            </p>
          </div>
        </div>
        
        <div className="rounded-xl border border-emerald-100 bg-emerald-50/50 p-5 text-sm dark:border-emerald-900 dark:bg-emerald-950/30">
          <p className="font-medium leading-6 text-emerald-900/90 dark:text-emerald-50/90">
            El cerro no era visitado ocasionalmente: <strong>se habitaba</strong>. Sus senderos, nombres y rincones nacieron de la relación cotidiana entre la comunidad y la tierra.
          </p>
        </div>
      </section>

      {/* Actividades tradicionales */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-700 text-white dark:bg-amber-600">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">Actividades tradicionales</h2>
        </div>

        <div className="rounded-xl border border-amber-100 bg-amber-50/70 p-6 dark:border-amber-900 dark:bg-amber-950/40">
          <p className="mb-4 text-sm leading-6 text-amber-900/90 dark:text-amber-50/90">
            El cerro ha sido, y sigue siendo, escenario de múltiples prácticas rurales:
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Cabalgatas",
              "Eventos religiosos",
              "Caminatas familiares",
              "Picnic en fechas patrias",
              "Rutas de arrieros y agricultores",
              "Caminos de visita entre vecinos",
              "Trekking",
              "Mountain Bike",
              "Juegos y exploraciones de la niñez campesina"
            ].map((actividad) => (
              <div key={actividad} className="flex items-center gap-2 rounded-lg bg-white/50 px-3 py-2 text-sm font-medium text-amber-950 dark:bg-amber-950/60 dark:text-amber-50">
                <svg className="h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{actividad}</span>
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm font-medium leading-6 text-amber-900/90 dark:text-amber-50/90">
            Más que un lugar físico, el cerro siempre fue entendido como <strong>un territorio común</strong>, compartido y cuidado por todos.
          </p>
        </div>
      </section>

      {/* Amenaza */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-700 text-white dark:bg-red-600">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
            </svg>
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">Amenaza contemporánea: loteos y urbanización</h2>
        </div>

        <div className="rounded-xl border border-red-100 bg-red-50/70 p-6 dark:border-red-900 dark:bg-red-950/40">
          <p className="mb-4 text-base font-medium leading-7 text-red-900/90 dark:text-red-50/90">
            En los últimos años surgió un conflicto que encendió las alarmas de la comunidad: <strong>la intención de lotear una parte importante del cerro para proyectos inmobiliarios.</strong>
          </p>
          
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-red-800 dark:text-red-300">
            Las consecuencias serían graves:
          </h3>
          
          <ul className="space-y-2.5 text-sm leading-6 text-red-900/90 dark:text-red-50/90">
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-600 dark:bg-red-400" />
              <span>Alteración del ecosistema y pérdida de biodiversidad</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-600 dark:bg-red-400" />
              <span>Interrupción de rutas de fauna nativa (zorros, aves, reptiles)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-600 dark:bg-red-400" />
              <span>Afectación de napas, nacientes y recargas de agua</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-600 dark:bg-red-400" />
              <span>Cierre o privatización de espacios tradicionalmente comunitarios</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-600 dark:bg-red-400" />
              <span>Daño al patrimonio histórico y cultural</span>
            </li>
          </ul>
          
          <p className="mt-5 text-sm font-medium leading-6 text-red-900/90 dark:text-red-50/90">
            La presión inmobiliaria amenaza un territorio que ha sido <strong>colectivo, vivo y rural por generaciones</strong>.
          </p>
        </div>
      </section>

      {/* Nace PRECERULO */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-700 text-white dark:bg-emerald-600">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">Nace PRECERULO: una respuesta de la comunidad</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-emerald-100 bg-emerald-50/70 p-6 dark:border-emerald-900 dark:bg-emerald-950/40">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">
              Tres pilares fundamentales
            </h3>
            <ol className="space-y-3 text-sm leading-6 text-emerald-900/90 dark:text-emerald-50/90">
              <li className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-xs font-bold text-white dark:bg-emerald-600">1</span>
                <span><strong>Proteger el cerro y su ecosistema.</strong></span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-xs font-bold text-white dark:bg-emerald-600">2</span>
                <span><strong>Impedir los loteos y la urbanización privada.</strong></span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-xs font-bold text-white dark:bg-emerald-600">3</span>
                <span><strong>Resguardar el territorio para futuras generaciones.</strong></span>
              </li>
            </ol>
          </div>

          <div className="rounded-xl border border-slate-200 bg-surface/90 p-6 dark:border-slate-800 dark:bg-surface/40">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-slate-700 dark:text-slate-300">
              La organización se sostiene gracias a:
            </h3>
            <ul className="space-y-2 text-sm leading-6 text-muted-foreground">
              {[
                "Aportes y voluntariado comunitario",
                "Actividades para reunir fondos",
                "Caminatas informativas",
                "Revisión de documentos e investigaciones históricas",
                "Charlas y educación ambiental",
                "Difusión y conciencia a través de redes sociales"
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-xl border border-emerald-100 bg-emerald-700 p-6 text-center text-white dark:border-emerald-900 dark:bg-emerald-800">
          <p className="text-base font-medium leading-7">
            La fuerza de PRECERULO es la misma que ha preservado el cerro durante décadas: <strong>la unión comunitaria</strong>.
          </p>
        </div>
      </section>

      {/* Inspiración */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-white dark:bg-blue-600">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
            </svg>
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">Inspiración desde otras comunas</h2>
        </div>

        <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-6 dark:border-blue-900 dark:bg-blue-950/40">
          <p className="mb-4 text-sm leading-6 text-blue-900/90 dark:text-blue-50/90">
            La lucha local no está sola. En Chile existen experiencias exitosas donde la organización comunitaria logró transformar amenazas en oportunidades:
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              "Parques comunitarios",
              "Santuarios de la naturaleza",
              "Áreas verdes protegidas",
              "Rutas patrimoniales recuperadas"
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 rounded-lg bg-white/50 px-3 py-2 text-sm font-medium text-blue-950 dark:bg-blue-950/60 dark:text-blue-50">
                <svg className="h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{item}</span>
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm leading-6 text-blue-900/90 dark:text-blue-50/90">
            Un ejemplo emblemático es <strong>Penco</strong>, donde la ciudadanía logró defender un espacio natural y convertirlo en un parque abierto a todos.
          </p>
          <p className="mt-2 text-sm leading-6 text-blue-900/90 dark:text-blue-50/90">
            PRECERULO busca recopilar estas historias como inspiración y guía para el proceso local.
          </p>
        </div>
      </section>

      {/* Llamado final */}
      <section className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-8 dark:border-emerald-900 dark:bg-emerald-950/40">
        <div className="space-y-6 text-center">
          <h2 className="text-2xl font-semibold text-emerald-900 dark:text-emerald-50">
            Un llamado a la comunidad
          </h2>
          <p className="mx-auto max-w-2xl text-base leading-7 text-emerald-900/90 dark:text-emerald-50/90">
            El cerro de El Rulo no es solo tierra:<br />
            es historia, es memoria, es naturaleza y es vida.
          </p>
          
          <div className="mx-auto max-w-xl">
            <p className="mb-4 text-sm font-medium text-emerald-800 dark:text-emerald-200">
              PRECERULO invita a:
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {["Vecinos", "Estudiantes", "Organizaciones locales", "Escuelas", "Amantes de la naturaleza"].map((item) => (
                <div key={item} className="rounded-lg bg-white/50 px-3 py-2 text-xs font-medium text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-50">
                  {item}
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm leading-6 text-emerald-900/90 dark:text-emerald-50/90">
              a participar, difundir, apoyar y proteger este territorio que pertenece a la comunidad, no a intereses privados.
            </p>
          </div>
          
          <div className="pt-4">
            <p className="text-base font-semibold text-emerald-900 dark:text-emerald-50">
              El cerro es pasado, presente y futuro.<br />
              <span className="text-lg">Y su protección depende de todas y todos.</span>
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="rounded-2xl border border-emerald-100 bg-emerald-700 p-8 text-center text-white dark:border-emerald-900 dark:bg-emerald-800">
        <h2 className="text-xl font-semibold">¿Conoces más historias del cerro?</h2>
        <p className="mt-2 text-sm text-emerald-50/90">
          Comparte tus recuerdos y relatos sobre el cerro de El Rulo, Millahue y Chillehue. 
          Cada historia fortalece nuestra memoria colectiva.
        </p>
        <div className="mt-6">
          <Button href="/contacto" size="lg" variant="secondary">
            Contáctanos
          </Button>
        </div>
      </section>
    </div>
  );
}



