import rehypeMathjax from "rehype-mathjax";
import rehypeStringify from "rehype-stringify";
import remarkMath from "remark-math";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";

type Options = {
  /** Number `equation`/`align` environments, e.g. so text can refer to "eq. (3)". */
  numberEquations?: boolean;
};

/**
 * Extra LaTeX commands, as `name: replacement` or `name: [replacement, argCount]`.
 * MathJax 3 lacks some commands KaTeX has; add them here if a page shows a
 * command name in red instead of rendering it.
 */
const MACROS = {
  bm: ["\\boldsymbol{#1}", 1], // bold math, from the LaTeX `bm` package
};

/**
 * Renders Markdown (with `$inline$` and `$$display$$` LaTeX) to an HTML string.
 * Math is typeset to SVG at build time, so pages need no client-side JavaScript.
 */
export async function markdownToHtml(
  markdown: string,
  { numberEquations = false }: Options = {},
): Promise<string> {
  // Built separately because rehype-mathjax's types omit `macros`, though it
  // passes all `tex` options through to MathJax.
  const tex = { tags: numberEquations ? "ams" : "none", macros: MACROS } as const;

  const file = await unified()
    .use(remarkParse)
    .use(remarkMath)
    .use(remarkRehype)
    .use(rehypeMathjax, { tex })
    .use(rehypeStringify)
    .process(markdown);
  return String(file);
}
