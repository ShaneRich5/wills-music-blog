// Site-wide settings. Change the name, tagline and links here.
export const site = {
  name: "Will's Music Blog",
  tagline: "Reviews, news and opinions from a music nerd.",
  description:
    "Album reviews, track reviews, news and opinion. Placeholder description — replace me.",
  author: "Will",
  // Leave a URL empty ("") to hide that link.
  social: {
    YouTube: "https://www.youtube.com/",
    Instagram: "https://www.instagram.com/",
    X: "https://x.com/",
  },
  contactEmail: "hello@example.com",
};

// Every post must use one of these category slugs in its frontmatter.
export const categories = [
  { slug: "album-reviews", name: "Album Reviews" },
  { slug: "track-reviews", name: "Track Reviews" },
  { slug: "news", name: "News" },
  { slug: "interviews", name: "Interviews" },
  { slug: "opinion", name: "Opinion" },
  { slug: "lists", name: "Lists" },
] as const;

export type CategorySlug = (typeof categories)[number]["slug"];

export const nav = [
  { href: "/", label: "Home" },
  { href: "/category/album-reviews", label: "Reviews" },
  { href: "/category/track-reviews", label: "Tracks" },
  { href: "/category/news", label: "News" },
  { href: "/category/interviews", label: "Interviews" },
  { href: "/category/opinion", label: "Opinion" },
  { href: "/category/lists", label: "Lists" },
  { href: "/about", label: "About" },
] as const;
