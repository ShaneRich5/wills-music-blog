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

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
] as const;
