import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

export type ImageItem = {
  src: string;
  alt: string;
  caption?: string;
};

export type PostFrontMatter = {
  title: string;
  description?: string;
  date?: string;
  tags?: string[];
  images?: ImageItem[] | Record<string, ImageItem[]>;
};

export type Post = {
  slug: string;
  frontMatter: PostFrontMatter;
  content: string;
};

const contentDir = path.join(process.cwd(), "content");

export async function getMarkdownBySlug(
  subdir: string,
  slug: string
): Promise<Post | null> {
  const realSlug = slug.replace(/\.mdx?$/, "");
  const filePath = path.join(contentDir, subdir, `${realSlug}.md`);

  if (!fs.existsSync(filePath)) {
    return null;
  }

  const file = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(file);

  const processed = await remark().use(html).process(content);
  const contentHtml = processed.toString();

  return {
    slug: realSlug,
    frontMatter: data as PostFrontMatter,
    content: contentHtml,
  };
}

export async function getAllPosts(): Promise<Post[]> {
  const postsDir = path.join(contentDir, "posts");
  
  if (!fs.existsSync(postsDir)) {
    return [];
  }

  const files = fs.readdirSync(postsDir).filter((f) => f.endsWith(".md"));

  if (files.length === 0) {
    return [];
  }

  const posts = await Promise.all(
    files.map((file) => {
      const slug = file.replace(/\.mdx?$/, "");
      return getMarkdownBySlug("posts", slug) as Promise<Post>;
    })
  );

  return posts
    .filter((post): post is Post => post !== null)
    .sort((a, b) => {
      const dateA = a.frontMatter.date || "";
      const dateB = b.frontMatter.date || "";
      return dateA < dateB ? 1 : -1;
    });
}

export async function getCasosSlugs(): Promise<string[]> {
  const casosDir = path.join(contentDir, "casos");
  if (!fs.existsSync(casosDir)) return [];
  const files = fs.readdirSync(casosDir).filter((f) => f.endsWith(".md"));
  return files.map((f) => f.replace(/\.mdx?$/, ""));
}



