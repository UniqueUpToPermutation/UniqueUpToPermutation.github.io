import Link from "next/link";
import { TUTORIALS_NAME } from "@/lib/constants";
import { getTutorialSections } from "@/lib/tutorials";
import { Container } from "./container";
import { SiteNav } from "./site-nav";

function TableOfContents({ currentHref }: { currentHref?: string }) {
  return (
    <nav aria-label="Tutorials" className="text-sm">
      <Link href="/tutorials" className="mb-4 block font-bold hover:underline">
        {TUTORIALS_NAME}
      </Link>
      {getTutorialSections().map((section) => (
        <div key={section.slug} className="mb-5">
          <div className="mb-1 font-semibold text-neutral-500">{section.title}</div>
          <ul>
            {section.pages.map(({ href, title }) => {
              const active = href === currentHref;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`block rounded px-2 py-1 ${
                      active
                        ? "bg-brand/10 font-semibold text-brand"
                        : "text-neutral-700 hover:bg-neutral-100 hover:text-black"
                    }`}
                  >
                    {title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

type Props = {
  /** The href of the tutorial being shown, to highlight it in the sidebar. */
  currentHref?: string;
  children: React.ReactNode;
};

/** Page frame for the tutorials: site nav, table-of-contents sidebar, and content. */
export function TutorialsShell({ currentHref, children }: Props) {
  return (
    <>
      <SiteNav />
      <Container>
        <div className="flex gap-12 py-8 lg:py-12">
          <aside className="sticky top-0 hidden max-h-screen w-64 shrink-0 overflow-y-auto py-4 lg:block">
            <TableOfContents currentHref={currentHref} />
          </aside>
          <main className="min-w-0 max-w-[52rem] flex-1">
            <details className="mb-8 rounded-lg border border-neutral-200 p-4 lg:hidden">
              <summary className="cursor-pointer font-semibold">Contents</summary>
              <div className="mt-4">
                <TableOfContents currentHref={currentHref} />
              </div>
            </details>
            {children}
          </main>
        </div>
      </Container>
    </>
  );
}
