import Image from "next/image";
import Link from "next/link";
import { Container } from "./container";
import { Arrow } from "./arrow";
import {
  programmingLanguages,
  resumeSections,
  type ResumeEntry,
  type ResumeSection,
} from "@/lib/resume";

export const RESUME_ID = "resume";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col pt-20">
      <h2 className="mb-10 pb-[15px] text-center text-4xl font-bold leading-tight tracking-tighter lg:mb-0 lg:text-left lg:text-[2.5rem]">
        {title}
      </h2>
      <div className="flex flex-col gap-5">{children}</div>
    </section>
  );
}

function Entry({ title, subtitle, info, logo, links }: ResumeEntry) {
  const subtitleLines = Array.isArray(subtitle) ? subtitle : [subtitle];
  return (
    <div className="flex flex-col items-center rounded-[20px] border-2 border-[#ebebeb] bg-[#f1f1f1] sm:flex-row">
      <div className="flex h-[150px] w-[150px] min-w-[150px] items-center justify-center">
        <Image
          src={logo.src}
          alt=""
          width={logo.width}
          height={logo.width}
          className="max-h-full max-w-full"
        />
      </div>
      <div className="mb-5 flex flex-auto flex-col self-stretch px-[15px] sm:mt-[15px] sm:self-auto sm:pl-0">
        <div className="text-2xl font-bold">{title}</div>
        <div>
          {subtitleLines.map((line) => (
            <div key={line}>{line}</div>
          ))}
        </div>
        <div className="italic">{info}</div>
        {links && (
          <div className="mt-[15px] flex flex-wrap gap-5">
            {links.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className="group flex w-[200px] items-center justify-center gap-1 rounded-[10px] bg-brand px-5 py-2 text-white transition-colors duration-200 hover:bg-accent"
              >
                {label} <Arrow />
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function Resume() {
  return (
    <div id={RESUME_ID} className="border-t border-neutral-200 bg-neutral-50 pb-[200px]">
      <Container>
        {resumeSections.map(({ title, entries }: ResumeSection) => (
          <Section key={title} title={title}>
            {entries.map((entry) => (
              <Entry key={`${entry.title} ${entry.info}`} {...entry} />
            ))}
          </Section>
        ))}
        <Section title="Programming Languages">
          <div className="flex flex-row flex-wrap gap-5">
            {programmingLanguages.map(({ name, src }) => (
              <Image
                key={name}
                src={src}
                alt={name}
                title={name}
                width={90}
                height={90}
                className="h-auto max-w-[90px]"
              />
            ))}
          </div>
        </Section>
      </Container>
    </div>
  );
}
