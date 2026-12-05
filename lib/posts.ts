import fs from "fs";
import matter from "gray-matter";
import path from "path";

export type Author = {
  name: string;
  picture: string;
};

export type Post = {
  slug: string;
  title: string;
  /** ISO date, e.g. "2024-04-11". */
  date: string;
  coverImage: string;
  author: Author;
  excerpt: string;
  ogImage: { url: string };
  /** Raw Markdown body (everything after the front matter). */
  content: string;
};

const POSTS_DIR = path.join(process.cwd(), "_posts");

export function getPostSlugs(): string[] {
  return fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.replace(/\.md$/, ""));
}

export function getPostBySlug(slug: string): Post {
  const source = fs.readFileSync(path.join(POSTS_DIR, `${slug}.md`), "utf8");
  const { data, content } = matter(source);
  return { ...data, slug, content } as Post;
}

/** All posts, newest first. */
export function getAllPosts(): Post[] {
  return getPostSlugs()
    .map(getPostBySlug)
    .sort((a, b) => (a.date > b.date ? -1 : 1));
}
