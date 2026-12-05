import Link from "next/link";
import { GITHUB_URL } from "@/lib/constants";
import { Container } from "./container";

const links = [
  { label: "Blog", href: "/blog" },
  { label: "Tutorials", href: "/tutorials" },
  { label: "GitHub", href: GITHUB_URL },
];

/** Slim navigation bar shown at the top of every page except the home page. */
export function SiteNav() {
  return (
    <nav className="border-b border-neutral-200">
      <Container>
        <div className="flex items-center justify-between gap-4 py-4">
          <Link href="/" className="font-semibold hover:underline">
            Philip A. Etter
          </Link>
          <ul className="flex gap-5 text-neutral-600">
            {links.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className="hover:text-black hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </nav>
  );
}
