import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/app/_components/arrow";
import { RESUME_ID, Resume } from "@/app/_components/resume";
import { GITHUB_URL, PROFILE_IMAGE } from "@/lib/constants";

const navCards = [
  {
    title: "About",
    href: `#${RESUME_ID}`,
    description: "See my work history, research publications, and educational credentials.",
  },
  {
    title: "Blog",
    href: "/blog",
    description:
      "See my blog about research in data science, computational mathematics, and other topics.",
  },
  {
    title: "Tutorials",
    href: "/tutorials",
    description: "See my collection of mathematics tutorials and explainers.",
  },
  {
    title: "GitHub",
    href: GITHUB_URL,
    description: "See my GitHub projects and experiments.",
  },
];

function NavCard({ title, href, description }: (typeof navCards)[number]) {
  return (
    <Link
      href={href}
      className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100"
    >
      <h2 className="mb-3 text-2xl font-semibold">
        {title} <Arrow />
      </h2>
      <p className="m-0 mx-auto max-w-[30ch] text-sm opacity-50 lg:mx-0">
        {description}
      </p>
    </Link>
  );
}

export default function Home() {
  return (
    <main>
      <div className="flex min-h-screen flex-col items-center px-6 py-12 md:p-24">
        <div className="my-auto flex flex-col items-center">
          <div className="flex flex-col items-center gap-8 md:flex-row md:gap-[50px]">
            <div className="aspect-square w-[300px] max-w-full overflow-hidden rounded-full shadow-[0_0_25px_rgba(0,0,0,0.3)]">
              <Image
                src={PROFILE_IMAGE}
                alt="Philip A. Etter"
                width={300}
                height={300}
                className="h-full w-full object-cover"
                priority
              />
            </div>
            <div className="text-center md:text-left">
              <h1 className="mb-3 text-4xl font-semibold">Philip A. Etter, Ph.D.</h1>
              <p className="mb-3 text-2xl opacity-50">
                Research Scientist,{" "}
                <Link
                  href="https://about.meta.com/realitylabs/"
                  className="transition-colors duration-300 hover:text-[blue]"
                >
                  Meta Reality Labs
                </Link>
              </p>
            </div>
          </div>

          <div className="my-[60px] rounded-[20px] bg-[rgb(245,245,245)] p-[15px] transition-colors duration-300 hover:bg-[rgb(240,240,240)]">
            <p className="max-w-[850px] text-center font-[Arial] text-base tracking-tight text-[rgb(128,128,128)] leading-normal min-[481px]:text-lg min-[769px]:text-[22px]">
              Hi! 👋 I&apos;m a computational mathematician working at Meta. I use model reduction
              and AI techniques to accelerate high-fidelity computational models. Applications of
              my research run the gamut from real-time interactive elasticity to extreme
              multilabel ranking!
            </p>
          </div>
        </div>

        <nav className="grid text-center lg:w-full lg:max-w-5xl lg:grid-cols-4 lg:text-left">
          {navCards.map((card) => (
            <NavCard key={card.title} {...card} />
          ))}
        </nav>
      </div>
      <Resume />
    </main>
  );
}
