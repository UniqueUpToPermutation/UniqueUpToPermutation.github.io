import type { Metadata } from "next";
import { BlogHeader } from "@/app/_components/blog-header";
import { Container } from "@/app/_components/container";
import { MarkdownBody } from "@/app/_components/markdown-body";
import { PostHeader } from "@/app/_components/post-header";
import { SiteNav } from "@/app/_components/site-nav";
import { markdownToHtml } from "@/lib/markdown";
import { getPostBySlug, getPostSlugs } from "@/lib/posts";

type Params = { slug: string };
type Props = { params: Promise<Params> };

// Only the posts in _posts/ exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { title, excerpt, ogImage } = getPostBySlug((await params).slug);
  return {
    title,
    description: excerpt,
    openGraph: { title, images: [ogImage.url] },
  };
}

export default async function PostPage({ params }: Props) {
  const post = getPostBySlug((await params).slug);
  const html = await markdownToHtml(post.content);

  return (
    <>
      <SiteNav />
      <main>
        <Container>
          <BlogHeader />
          <article className="mb-32">
            <PostHeader {...post} />
            <div className="article-width">
              <MarkdownBody html={html} />
            </div>
          </article>
        </Container>
      </main>
    </>
  );
}
