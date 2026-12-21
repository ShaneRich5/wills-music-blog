import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";
import { siteUrl } from "@/lib/site";

// Served at /sitemap.xml: the homepage, About and every published post.
// Drafts are already left out by getAllPosts.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl },
    { url: `${siteUrl}/about` },
    ...getAllPosts().map((post) => ({
      url: `${siteUrl}/posts/${post.slug}`,
      lastModified: post.date,
    })),
  ];
}
