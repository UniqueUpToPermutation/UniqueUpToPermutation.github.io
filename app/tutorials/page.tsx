import type { Metadata } from "next";
import Link from "next/link";
import { TutorialsShell } from "@/app/_components/tutorials-shell";
import { TUTORIALS_NAME } from "@/lib/constants";
import { getTutorialSections } from "@/lib/tutorials";

export const metadata: Metadata = {
  title: "Tutorials",
  description: "Tutorials on mathematics, computer science, and physics.",
};

export default function TutorialsIndex() {
  return (
    <TutorialsShell>
      <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">{TUTORIALS_NAME}</h1>
      <p className="mb-12 text-lg text-neutral-600">
        A collection of my tutorials on mathematics, computer science, and physics. This section
        is still growing.
      </p>
      <div className="flex flex-col gap-10">
        {getTutorialSections().map((section) => (
          <section key={section.slug}>
            <h2 className="mb-3 text-2xl font-semibold">{section.title}</h2>
            <ol className="flex flex-col gap-1">
              {section.pages.map(({ href, title }, i) => (
                <li key={href}>
                  <Link href={href} className="text-lg text-[blue] hover:underline">
                    {section.pages.length > 1 && `${i + 1}. `}
                    {title}
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </TutorialsShell>
  );
}
