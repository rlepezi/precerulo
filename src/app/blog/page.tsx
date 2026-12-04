import Link from "next/link";
import { getAllPosts } from "@/lib/md";
import { SectionTitle } from "@/components/SectionTitle";

export default async function BlogPage() {
  const posts = await getAllPosts();

  return (
    <div className="space-y-8 pb-10 pt-2 sm:space-y-12 sm:pb-14 sm:pt-4">
      <SectionTitle
        eyebrow="Actualidades"
        title="Noticias y Actualizaciones"
        subtitle="Sigue las actividades, logros y novedades de PRECERULO y la defensa de los cerros de El Rulo, Millahue y Chillehue."
      />

      {posts.length === 0 ? (
        <div className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-8 text-center dark:border-emerald-900 dark:bg-emerald-950/40">
          <p className="text-sm text-emerald-900/80 dark:text-emerald-100/80">
            Próximamente publicaremos noticias y actualizaciones sobre nuestras actividades.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="flex h-full flex-col justify-between rounded-2xl border border-emerald-100 bg-surface/90 p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-emerald-900 dark:bg-surface/40"
            >
              <div className="space-y-3">
                {post.frontMatter.date && (
                  <time
                    dateTime={post.frontMatter.date}
                    className="text-xs font-medium uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300"
                  >
                    {new Date(post.frontMatter.date).toLocaleDateString("es-CL", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                )}
                <h2 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                  {post.frontMatter.title}
                </h2>
                {post.frontMatter.description && (
                  <p className="text-sm leading-6 text-muted-foreground">
                    {post.frontMatter.description}
                  </p>
                )}
                {post.frontMatter.tags && post.frontMatter.tags.length > 0 && (
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {post.frontMatter.tags.map((tag) => (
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
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center text-sm font-medium text-emerald-700 underline underline-offset-4 hover:text-emerald-800 dark:text-emerald-300 dark:hover:text-emerald-200"
                >
                  Leer más →
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}



