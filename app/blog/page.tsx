import type { Metadata } from "next";
import { BlogIntro } from "@/app/_components/blog-header";
import { Container } from "@/app/_components/container";
import { HeroPost, MoreStories } from "@/app/_components/post-preview";
import { SiteNav } from "@/app/_components/site-nav";
import { BLOG_NAME } from "@/lib/constants";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: BLOG_NAME,
};

export default function BlogIndex() {
  const [latest, ...older] = getAllPosts();

  return (
    <>
      <SiteNav />
      <main>
        <Container>
          <BlogIntro />
          {latest && <HeroPost post={latest} />}
          {older.length > 0 && <MoreStories posts={older} />}
        </Container>
      </main>
    </>
  );
}
