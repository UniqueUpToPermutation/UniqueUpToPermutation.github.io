import fs from "fs";
import path from "path";
import meta from "@/_tutorials/_meta.json";

/**
 * Tutorials live in `_tutorials/<section>/<page>.md` and are listed, in order,
 * in `_tutorials/_meta.json`. A tutorial is only published if it is listed there.
 */

export type TutorialLink = {
  section: string;
  page: string;
  title: string;
  href: string;
};

export type TutorialSection = {
  slug: string;
  title: string;
  pages: TutorialLink[];
};

export type Tutorial = TutorialLink & {
  /** Raw Markdown body. */
  content: string;
  prev?: TutorialLink;
  next?: TutorialLink;
};

const TUTORIALS_DIR = path.join(process.cwd(), "_tutorials");

export function getTutorialSections(): TutorialSection[] {
  return meta.map(({ slug: section, title, pages }) => ({
    slug: section,
    title,
    pages: Object.entries(pages).map(([page, pageTitle]) => ({
      section,
      page,
      title: pageTitle,
      href: `/tutorials/${section}/${page}`,
    })),
  }));
}

/** Every tutorial, in reading order. */
export function getAllTutorialLinks(): TutorialLink[] {
  return getTutorialSections().flatMap((section) => section.pages);
}

export function getTutorial(section: string, page: string): Tutorial | undefined {
  const links = getAllTutorialLinks();
  const index = links.findIndex((l) => l.section === section && l.page === page);
  if (index === -1) return undefined;

  const content = fs.readFileSync(
    path.join(TUTORIALS_DIR, section, `${page}.md`),
    "utf8",
  );
  return {
    ...links[index],
    content,
    prev: links[index - 1],
    next: links[index + 1],
  };
}
