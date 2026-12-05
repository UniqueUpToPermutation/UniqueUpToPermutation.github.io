import type { Metadata } from "next";
import { BlogHeader } from "@/app/_components/blog-header";
import { Container } from "@/app/_components/container";
import { MarkdownBody } from "@/app/_components/markdown-body";
import { PostHeader } from "@/app/_components/post-header";
import { SiteNav } from "@/app/_components/site-nav";
import { markdownToHtml } from "@/lib/markdown";
import { getPostBySlug, getPostSlugs } from "@/lib/posts";

type Props = {
  params: { slug: string };
};

// Only the posts in _posts/ exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams(): Props["params"][] {
  return getPostSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const { title, excerpt, ogImage } = getPostBySlug(params.slug);
  return {
    title,
    description: excerpt,
    openGraph: { title, images: [ogImage.url] },
  };
}

export default async function PostPage({ params }: Props) {
  const post = getPostBySlug(params.slug);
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
