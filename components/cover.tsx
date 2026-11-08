import type { Post } from "@/lib/posts";

// Generated cover art: a colour from the post's slug with the title on top.
export function Cover({ post, className = "" }: { post: Post; className?: string }) {
  return (
    <div
      aria-hidden
      // The hue comes from the slug, so each post gets its own stable colours.
      style={{ "--hue": hash(post.slug) % 360 } as React.CSSProperties}
      className={`@container relative flex flex-col justify-end overflow-hidden bg-linear-140 from-[hsl(var(--hue)_70%_52%)] to-[hsl(calc(var(--hue)+55)_65%_20%)] p-[8%] text-white before:absolute before:inset-0 before:bg-[repeating-radial-gradient(circle_at_78%_22%,transparent_0_7px,rgb(0_0_0/0.14)_7px_8px)] ${className}`}
    >
      <span className="relative line-clamp-3 text-[9cqw] leading-[1.05] font-extrabold @max-[8rem]:hidden">
        {post.title}
      </span>
    </div>
  );
}

function hash(value: string): number {
  let h = 0;
  for (const char of value) h = (h * 31 + char.charCodeAt(0)) >>> 0;
  return h;
}
