import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarkdownBody } from "@/app/_components/markdown-body";
import { TutorialsShell } from "@/app/_components/tutorials-shell";
import { markdownToHtml } from "@/lib/markdown";
import { getAllTutorialLinks, getTutorial, type TutorialLink } from "@/lib/tutorials";

type Params = { section: string; page: string };
type Props = { params: Promise<Params> };

// Only tutorials listed in _tutorials/_meta.json exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return getAllTutorialLinks().map(({ section, page }) => ({ section, page }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section, page } = await params;
  return { title: getTutorial(section, page)?.title };
}

function PagerLink({ link, direction }: { link: TutorialLink; direction: "prev" | "next" }) {
  const isNext = direction === "next";
  return (
    <Link
      href={link.href}
      className={`flex-1 rounded-lg border border-neutral-200 p-4 transition-colors hover:border-brand ${
        isNext ? "text-right" : ""
      }`}
    >
      <div className="text-sm text-neutral-500">{isNext ? "Next →" : "← Previous"}</div>
      <div className="font-semibold">{link.title}</div>
    </Link>
  );
}

export default async function TutorialPage({ params }: Props) {
  const { section, page } = await params;
  const tutorial = getTutorial(section, page);
  if (!tutorial) notFound();

  const html = await markdownToHtml(tutorial.content, { numberEquations: true });

  return (
    <TutorialsShell currentHref={tutorial.href}>
      <article className="[&_h1:first-child]:mt-0">
        <MarkdownBody html={html} />
      </article>
      <nav className="mt-16 flex flex-col gap-4 border-t border-neutral-200 pt-8 sm:flex-row">
        {tutorial.prev ? <PagerLink link={tutorial.prev} direction="prev" /> : <div className="flex-1" />}
        {tutorial.next && <PagerLink link={tutorial.next} direction="next" />}
      </nav>
    </TutorialsShell>
  );
}
