// Loads posts from Markdown files in content/posts.
//
// This is the only file that knows where content lives. To move to a CMS
// later, rewrite these functions to fetch from it and keep the same Post shape.
import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
import { parse as parseYaml } from "yaml";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");
const EXCERPT_LENGTH = 160;

export type Post = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  html: string;
};

let cache: Post[] | undefined;

export function getAllPosts(): Post[] {
  cache ??= fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".md"))
    .map((file) => readPost(file))
    .filter((post) => post !== undefined)
    .sort((a, b) => b.date.localeCompare(a.date));
  return cache;
}

export function getPost(slug: string): Post | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}

// Returns undefined for drafts (`draft: true`), which are left off the site entirely.
function readPost(file: string): Post | undefined {
  const source = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) fail(file, "missing the --- frontmatter block at the top");

  const data = parseYaml(match[1]) ?? {};
  // Checked before validation so an unfinished draft can never break the build.
  if (data.draft === true) return undefined;
  for (const field of ["title", "date"]) {
    if (!data[field]) fail(file, `missing required field "${field}"`);
  }

  const html = marked.parse(match[2], { async: false });
  return {
    slug: file.replace(/\.md$/, ""),
    title: String(data.title).trim(),
    date: String(data.date),
    excerpt: excerptFrom(html),
    html,
  };
}

const ENTITIES: Record<string, string> = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'" };

// The opening paragraphs of the post as plain text, cut at a word boundary.
function excerptFrom(html: string): string {
  const paragraphs = html.match(/<p>[\s\S]*?<\/p>/g) ?? [];
  const text = paragraphs
    .join(" ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[#a-z0-9]+;/gi, (entity) => ENTITIES[entity] ?? " ")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= EXCERPT_LENGTH) return text;
  return text.slice(0, text.lastIndexOf(" ", EXCERPT_LENGTH)) + "…";
}

function fail(file: string, problem: string): never {
  throw new Error(`content/posts/${file}: ${problem}`);
}
