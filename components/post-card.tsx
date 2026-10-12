import Link from "next/link";
import { Cover } from "@/components/cover";
import { Card, DateBar } from "@/components/ui";
import type { Post } from "@/lib/posts";

export function PostCard({ post }: { post: Post }) {
  const href = `/posts/${post.slug}`;
  return (
    <Card as="article">
      <DateBar post={post} />
      <div className="flex flex-col items-center p-4 text-center">
        <Link href={href} tabIndex={-1} aria-hidden className="block w-full">
          <Cover
            post={post}
            sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
            className={`rounded-sm border-2 border-ink shadow-hard-sm ${post.review ? "aspect-square" : "aspect-[16/10]"}`}
          />
        </Link>
        <h2 className="mt-4 text-xl leading-tight font-extrabold text-balance">
          <Link href={href} className="hover:underline">
            {post.title}
          </Link>
        </h2>
        <p className="mt-2 text-[11px] font-extrabold tracking-wide uppercase">{post.author}</p>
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

// Two staggered columns of cards, newest first, alternating left and right.
export function PostGrid({ posts }: { posts: Post[] }) {
  if (posts.length === 0) {
    return <Card className="p-6 text-center font-semibold">Nothing here yet — check back soon.</Card>;
  }
  const columns = [0, 1].map((c) => posts.filter((_, i) => i % 2 === c));
  return (
    <div className="flex flex-col gap-8 sm:grid sm:grid-cols-2 sm:items-start">
      {columns.map((column, c) => (
        // On phones the columns dissolve into one list, and `order` keeps it newest-first.
        <div key={c} className="contents sm:flex sm:flex-col sm:gap-8">
          {column.map((post, i) => (
            <div key={post.slug} style={{ order: i * 2 + c }}>
              <PostCard post={post} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
