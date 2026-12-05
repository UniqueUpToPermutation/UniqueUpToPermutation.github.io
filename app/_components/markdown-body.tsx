import styles from "./markdown.module.css";

/** Renders HTML produced by `markdownToHtml` with the site's article typography. */
export function MarkdownBody({ html }: { html: string }) {
  return <div className={styles.markdown} dangerouslySetInnerHTML={{ __html: html }} />;
}
