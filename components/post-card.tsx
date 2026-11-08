import Link from "next/link";
import { Cover } from "@/components/cover";
import { Card, DateBar } from "@/components/ui";
import type { Post } from "@/lib/posts";

export function PostCard({ post }: { post: Post }) {
  const href = `/posts/${post.slug}`;
  return (
    <Card as="article">
      <DateBar date={post.date} />
      <div className="flex flex-col items-center p-4 text-center">
        <Link href={href} tabIndex={-1} aria-hidden className="block w-full">
          <Cover post={post} className="aspect-[16/10] rounded-sm border-2 border-ink shadow-hard-sm" />
        </Link>
        <h2 className="mt-4 text-xl leading-tight font-extrabold text-balance">
          <Link href={href} className="hover:underline">
            {post.title}
          </Link>
        </h2>
        <p className="mt-2 text-xs leading-relaxed">{post.excerpt}</p>
        <div className="mt-4 flex items-center gap-2">
          <span className="h-0.5 w-6 bg-ink" aria-hidden />
          <Link
            href={href}
            aria-label={`Read more: ${post.title}`}
            className="rounded-md border-2 border-ink bg-accent px-4 pb-1 text-sm leading-none font-extrabold tracking-widest hover:bg-white"
          >
            ...
          </Link>
          <span className="h-0.5 w-6 bg-ink" aria-hidden />
        </div>
      </div>
    </Card>
  );
}

export function PostGrid({ posts }: { posts: Post[] }) {
  if (posts.length === 0) {
    return <Card className="p-6 text-center font-semibold">Nothing here yet — check back soon.</Card>;
  }
  return (
    <div className="grid items-start gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <PostCard key={post.slug} post={post} />
      ))}
    </div>
  );
}
