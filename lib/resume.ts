/**
 * Content for the résumé section of the home page.
 * Edit this file to update education, jobs, publications, or languages.
 */

export type ResumeLogo = {
  src: string;
  /** Rendered width in pixels (logos sit in a 150×150 box). */
  width: number;
};

export type ResumeEntry = {
  title: string;
  /** One or more lines shown under the title. */
  subtitle: string | string[];
  /** Dates, venue, etc. Shown in italics. */
  info: string;
  logo: ResumeLogo;
  links?: { label: string; href: string }[];
};

export type ResumeSection = {
  title: string;
  entries: ResumeEntry[];
};

const logos = {
  stanford: { src: "/assets/resume/stanford.webp", width: 150 },
  princeton: { src: "/assets/resume/princeton.svg", width: 90 },
  meta: { src: "/assets/resume/meta-logo.svg", width: 130 },
  amazon: { src: "/assets/resume/amazon-logo.svg", width: 90 },
  sandia: { src: "/assets/resume/sandia.png", width: 90 },
  google: { src: "/assets/resume/google.svg", width: 90 },
  paper: { src: "/assets/resume/paper.png", width: 100 },
  chart: { src: "/assets/resume/chart.svg", width: 90 },
} satisfies Record<string, ResumeLogo>;

export const resumeSections: ResumeSection[] = [
  {
    title: "Education",
    entries: [
      {
        title: "Stanford University",
        subtitle: "Ph.D., Computational and Mathematical Engineering",
        info: "2017 — 2022",
        logo: logos.stanford,
        links: [{ label: "Thesis", href: "https://searchworks.stanford.edu/view/14232875" }],
      },
      {
        title: "Princeton University",
        subtitle: ["B.A., Mathematics", "Minor: Computer Science, Applied Mathematics"],
        info: "2013 — 2017",
        logo: logos.princeton,
        links: [
          { label: "Thesis", href: "https://dataspace.princeton.edu/handle/88435/dsp012801pj966" },
        ],
      },
    ],
  },
  {
    title: "Work Experience",
    entries: [
      {
        title: "Unnamed Hedge Fund",
        subtitle: "Quantitative Researcher",
        info: "2025 — Current",
        logo: logos.chart,
      },
      {
        title: "Meta (Promotion)",
        subtitle: "Research Scientist L5",
        info: "2024 — 2025",
        logo: logos.meta,
      },
      {
        title: "Meta",
        subtitle: "Research Scientist L4",
        info: "2022 — 2024",
        logo: logos.meta,
      },
      {
        title: "Meta",
        subtitle: "Research Scientist Intern",
        info: "Summer 2021",
        logo: logos.meta,
      },
      {
        title: "Amazon",
        subtitle: "Applied Data Scientist Intern",
        info: "Summer 2020",
        logo: logos.amazon,
      },
      {
        title: "Sandia National Laboratories",
        subtitle: "Data Scientist Intern",
        info: "Summer 2018",
        logo: logos.sandia,
      },
      {
        title: "Google",
        subtitle: "Software Engineering Intern",
        info: "Summer 2014",
        logo: logos.google,
      },
    ],
  },
  {
    title: "Publications",
    entries: [
      {
        title: "Force-Dual Modes: Subspace Design from Stochastic Forces",
        subtitle: "Otman Benchekroun, Eitan Grinspun, Maurizio Chiaramonte, Philip A. Etter",
        info: "ACM Transactions on Graphics",
        logo: logos.paper,
        links: [{ label: "Paper Link", href: "https://dl.acm.org/doi/10.1145/3763310" }],
      },
      {
        title: "Operator Shifting for General Noisy Matrix Systems",
        subtitle: "Philip A. Etter, Lexing Ying",
        info: "SIAM Journal on Mathematics of Data Science",
        logo: logos.paper,
        links: [
          { label: "Blog Post", href: "/posts/gen-op-shift" },
          { label: "Paper Link", href: "https://epubs.siam.org/doi/abs/10.1137/21M1416849" },
        ],
      },
      {
        title: "Operator Shifting for Noisy Elliptic Systems",
        subtitle: "Philip A. Etter, Lexing Ying",
        info: "Research in the Mathematical Sciences",
        logo: logos.paper,
        links: [
          { label: "Blog Post", href: "/posts/elliptic-op-shift" },
          {
            label: "Paper Link",
            href: "https://link.springer.com/article/10.1007/s40687-023-00414-x",
          },
        ],
      },
      {
        title:
          "Enterprise-Scale Search: Accelerating Inference for Sparse Extreme Multi-Label Ranking Trees",
        subtitle: "Philip A. Etter, Kai Zhong, Hsiang-Fu Yu, Lexing Ying, Injerjit Dhillon",
        info: "Proceedings of the ACM Web Conference",
        logo: logos.paper,
        links: [
          { label: "Blog Post", href: "/posts/sparse-xmr" },
          { label: "Paper Link", href: "https://dl.acm.org/doi/10.1145/3485447.3511973" },
        ],
      },
      {
        title:
          "Online Adaptive Basis Refinement and Compression for Reduced-Order Models via Vector-Space Sieving",
        subtitle: "Philip A. Etter, Kevin Carlberg",
        info: "Computer Methods in Applied Mechanics and Engineering",
        logo: logos.paper,
        links: [
          { label: "Blog Post", href: "/posts/adaptive-rom" },
          {
            label: "Paper Link",
            href: "https://www.sciencedirect.com/science/article/abs/pii/S0045782520301146",
          },
        ],
      },
      {
        title: "Coarse-Proxy Reduced Basis Methods for Integral Equations",
        subtitle: "Philip A. Etter, Yuwei Fan, Lexing Ying",
        info: "Journal of Computational Physics",
        logo: logos.paper,
        links: [
          { label: "Blog Post", href: "/posts/coarse-proxy" },
          {
            label: "Paper Link",
            href: "https://www.sciencedirect.com/science/article/abs/pii/S0021999122008981",
          },
        ],
      },
    ],
  },
];

export const programmingLanguages = [
  { name: "C++", src: "/assets/resume/cpp.png" },
  { name: "C#", src: "/assets/resume/cs.png" },
  { name: "Python", src: "/assets/resume/python.png" },
  { name: "Rust", src: "/assets/resume/rust.png" },
];
