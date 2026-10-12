// Styles Markdown-rendered HTML (and other long-form text) with Tailwind Typography.
const proseClasses = [
  "prose prose-neutral max-w-none [--tw-prose-body:var(--color-ink)]",
  "prose-headings:font-extrabold",
  "prose-a:decoration-accent prose-a:decoration-[3px] prose-a:underline-offset-[3px]",
  "prose-blockquote:border-accent prose-blockquote:font-normal",
  "prose-img:w-full [&_iframe]:aspect-video [&_iframe]:h-auto [&_iframe]:w-full",
].join(" ");

export function Prose({ html, children }: { html?: string; children?: React.ReactNode }) {
  if (html !== undefined) {
    return <div className={proseClasses} dangerouslySetInnerHTML={{ __html: html }} />;
  }
  return <div className={proseClasses}>{children}</div>;
}
