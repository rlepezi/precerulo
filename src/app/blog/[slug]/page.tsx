import { notFound } from "next/navigation";
import Link from "next/link";
import { getMarkdownBySlug, getAllPosts } from "@/lib/md";

type Params = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params;
  const post = await getMarkdownBySlug("posts", slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="space-y-8 pb-10 pt-2 sm:pb-14 sm:pt-4">
      <div className="mb-6">
        <Link
          href="/blog"
          className="inline-flex items-center text-sm font-medium text-emerald-700 hover:text-emerald-800 dark:text-emerald-300 dark:hover:text-emerald-200"
        >
          ← Volver a noticias
        </Link>
      </div>

      <article className="prose prose-slate max-w-4xl dark:prose-invert prose-headings:font-semibold prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-6 prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-4 prose-p:text-base prose-p:leading-7 prose-ul:my-6 prose-li:my-2 prose-strong:text-foreground prose-strong:font-semibold prose-a:text-emerald-700 prose-a:no-underline hover:prose-a:underline dark:prose-a:text-emerald-300">
        <header className="mb-8">
          {post.frontMatter.date && (
            <time
              dateTime={post.frontMatter.date}
              className="text-xs font-medium uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400"
            >
              {new Date(post.frontMatter.date).toLocaleDateString("es-CL", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
          )}
          <h1 className="mt-2 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {post.frontMatter.title}
          </h1>
          {post.frontMatter.description && (
            <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
              {post.frontMatter.description}
            </p>
          )}
          {post.frontMatter.tags && post.frontMatter.tags.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2">
              {post.frontMatter.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800 ring-1 ring-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-200 dark:ring-emerald-900"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </header>
        <div
          className="prose prose-slate max-w-none dark:prose-invert"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </article>

      <div className="mt-12 rounded-2xl border border-emerald-100 bg-emerald-50/50 p-6 dark:border-emerald-900 dark:bg-emerald-950/40">
        <h2 className="text-lg font-semibold text-emerald-900 dark:text-emerald-50">
          ¿Te gustó esta noticia?
        </h2>
        <p className="mt-2 text-sm text-emerald-800/90 dark:text-emerald-100/90">
          Comparte esta información y súmate a la defensa de los cerros de El Rulo, Millahue y Chillehue.
        </p>
        <div className="mt-4 flex gap-3">
          <Link
            href="/participa"
            className="inline-flex items-center rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-700"
          >
            Participa
          </Link>
          <Link
            href="/donar"
            className="inline-flex items-center rounded-lg border border-emerald-700 px-4 py-2 text-sm font-medium text-emerald-700 transition hover:bg-emerald-50 dark:border-emerald-600 dark:text-emerald-300 dark:hover:bg-emerald-900/40"
          >
            Donar
          </Link>
        </div>
      </div>
    </div>
  );
}



