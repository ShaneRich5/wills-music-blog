// Site-wide settings. Change the name, tagline and links here.
export const site = {
  name: "Play The Songs",
  tagline: "Reviews, news and opinions from a music nerd.",
  description:
    "Music reviews, news and opinion. Placeholder description — replace me.",
  author: "Will",
  // Leave a URL empty ("") to hide that link.
  social: {
    YouTube: "https://www.youtube.com/",
    Instagram: "https://www.instagram.com/",
    X: "https://x.com/",
  },
  contactEmail: "hello@example.com",
};

// The site's public address, used for absolute links in the sitemap, robots.txt
// and social previews. Set NEXT_PUBLIC_SITE_URL in Vercel once the site has its
// own domain; until then Vercel's production URL is used automatically.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
] as const;
