import Link from "next/link";
import { BLOG_NAME } from "@/lib/constants";

/** Large title block at the top of the blog index. */
export function BlogIntro() {
  return (
    <section className="mb-16 mt-16 flex flex-col md:mb-12">
      <h1 className="text-5xl font-bold leading-tight tracking-tighter md:pr-8 md:text-8xl">
        {BLOG_NAME}.
      </h1>
      <h2 className="text-2xl md:pr-8 md:text-5xl">Philip A. Etter&apos;s Blog</h2>
    </section>
  );
}

/** Smaller title at the top of each post, linking back to the blog index. */
export function BlogHeader() {
  return (
    <h2 className="mb-20 mt-8 text-2xl font-bold leading-tight tracking-tight md:text-4xl md:tracking-tighter">
      <Link href="/blog" className="hover:underline">
        {BLOG_NAME}
      </Link>
      .
    </h2>
  );
}
