import { notFound } from "next/navigation";
import { getMarkdownBySlug, getCasosSlugs } from "@/lib/md";

type Params = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  const slugs = await getCasosSlugs();
  return slugs.map((slug) => ({ slug }));
}

export default async function CasoDetailPage({ params }: Params) {
  const { slug } = await params;
  const post = await getMarkdownBySlug("casos", slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="prose prose-slate max-w-4xl py-4 dark:prose-invert prose-headings:font-semibold prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-6 prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-4 prose-p:text-base prose-p:leading-7 prose-ul:my-6 prose-li:my-2 prose-strong:text-foreground prose-strong:font-semibold prose-a:text-emerald-700 prose-a:no-underline hover:prose-a:underline dark:prose-a:text-emerald-300">
      <header className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
          Casos desde otros territorios
        </p>
        <h1 className="mt-2 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {post.frontMatter.title}
        </h1>
        {post.frontMatter.description && (
          <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
            {post.frontMatter.description}
          </p>
        )}
      </header>
      <div
        className="prose prose-slate max-w-none dark:prose-invert"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </article>
  );
}


