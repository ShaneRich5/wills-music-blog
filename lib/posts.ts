// Loads posts from Markdown files in content/posts.
//
// This is the only file that knows where content lives. To move to a CMS
// later, rewrite these functions to fetch from it and keep the same Post shape.
import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
import { parse as parseYaml } from "yaml";
import { categories, type CategorySlug } from "./site";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

export type Review = {
  artist: string;
  album?: string;
  track?: string;
  label?: string;
  released?: string;
  score?: number;
  favTracks?: string[];
  leastFavTrack?: string;
};

export type Post = {
  slug: string;
  title: string;
  date: string;
  author: string;
  category: CategorySlug;
  genres: string[];
  excerpt: string;
  cover?: string;
  youtube?: string;
  featured: boolean;
  review?: Review;
  html: string;
};

export type Genre = { slug: string; name: string; count: number };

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

export function getPostsByCategory(category: string): Post[] {
  return getAllPosts().filter((post) => post.category === category);
}

export function getPostsByGenre(genreSlug: string): Post[] {
  return getAllPosts().filter((post) =>
    post.genres.some((genre) => slugify(genre) === genreSlug),
  );
}

export function getFeaturedPosts(): Post[] {
  return getAllPosts().filter((post) => post.featured);
}

export function getAllGenres(): Genre[] {
  const genres = new Map<string, Genre>();
  for (const post of getAllPosts()) {
    for (const name of post.genres) {
      const slug = slugify(name);
      const genre = genres.get(slug) ?? { slug, name, count: 0 };
      genre.count++;
      genres.set(slug, genre);
    }
  }
  return [...genres.values()].sort((a, b) => a.name.localeCompare(b.name));
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// Returns undefined for drafts, which are skipped (and not validated, since they
// may be half-written).
function readPost(file: string): Post | undefined {
  const source = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) fail(file, "missing the --- frontmatter block at the top");

  const data = parseYaml(match[1]) ?? {};
  if (data.draft === true) return undefined;
  for (const field of ["title", "date", "category", "excerpt"]) {
    if (!data[field]) fail(file, `missing required field "${field}"`);
  }
  if (!categories.some((c) => c.slug === data.category)) {
    fail(
      file,
      `unknown category "${data.category}" (use one of: ${categories.map((c) => c.slug).join(", ")})`,
    );
  }
  // The CMS saves optional fields as empty strings or null, so treat those as unset.
  return {
    slug: file.replace(/\.md$/, ""),
    title: data.title,
    date: String(data.date),
    author: data.author || "Staff",
    category: data.category,
    genres: (data.genres ?? []).filter(Boolean),
    excerpt: data.excerpt,
    cover: data.cover || undefined,
    youtube: data.youtube || undefined,
    featured: data.featured === true,
    review: readReview(file, data.review),
    html: marked.parse(match[2], { async: false }),
  };
}

function readReview(file: string, raw: Record<string, unknown> | null | undefined): Review | undefined {
  const isSet = (value: unknown) =>
    Array.isArray(value) ? value.length > 0 : value !== null && value !== undefined && value !== "";
  if (!raw || !Object.values(raw).some(isSet)) return undefined;
  if (!raw.artist) fail(file, `review is missing "artist"`);

  const text = (value: unknown) => (isSet(value) ? String(value) : undefined);
  const favTracks = Array.isArray(raw.favTracks) ? raw.favTracks.filter(Boolean).map(String) : [];
  return {
    artist: String(raw.artist),
    album: text(raw.album),
    track: text(raw.track),
    label: text(raw.label),
    released: text(raw.released),
    score: isSet(raw.score) ? Number(raw.score) : undefined,
    favTracks: favTracks.length > 0 ? favTracks : undefined,
    leastFavTrack: text(raw.leastFavTrack),
  };
}

function fail(file: string, problem: string): never {
  throw new Error(`content/posts/${file}: ${problem}`);
}
