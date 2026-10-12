import Image from "next/image";
import type { Post } from "@/lib/posts";

type CoverProps = {
  post: Post;
  sizes: string;
  className?: string;
  eager?: boolean;
  showScore?: boolean;
};

// Shows the post's cover image, or generated placeholder art when it has none.
export function Cover({
  post,
  sizes,
  className = "",
  eager,
  showScore = true,
}: CoverProps) {
  return (
    <div className={`relative overflow-hidden bg-ink ${className}`}>
      {post.cover ? (
        <Image
          src={post.cover}
          alt=""
          fill
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
          className="object-cover"
        />
      ) : (
        <PlaceholderArt post={post} />
      )}
      {showScore && post.review?.score !== undefined && (
        <span className="absolute right-0 bottom-0 rounded-tl-sm border-t-2 border-l-2 border-ink bg-accent px-2 py-1 text-lg leading-none font-extrabold text-ink">
          {post.review.score}
          <span className="text-xs">/10</span>
        </span>
      )}
    </div>
  );
}

function PlaceholderArt({ post }: { post: Post }) {
  const heading = post.review?.album ?? post.review?.track ?? post.title;
  return (
    <div
      aria-hidden
      // The hue comes from the slug, so each post gets its own stable colours.
      style={{ "--hue": hash(post.slug) % 360 } as React.CSSProperties}
      className="@container absolute inset-0 flex flex-col justify-end bg-linear-140 from-[hsl(var(--hue)_70%_52%)] to-[hsl(calc(var(--hue)+55)_65%_20%)] p-[8%] text-white before:absolute before:inset-0 before:bg-[repeating-radial-gradient(circle_at_78%_22%,transparent_0_7px,rgb(0_0_0/0.14)_7px_8px)]"
    >
      {post.review?.artist && (
        <span className="relative text-[7cqw] font-semibold tracking-wide uppercase opacity-80 @max-[8rem]:hidden">
          {post.review.artist}
        </span>
      )}
      <span className="relative line-clamp-3 text-[11cqw] leading-[1.05] font-extrabold @max-[8rem]:hidden">
        {heading}
      </span>
    </div>
  );
}

function hash(value: string): number {
  let h = 0;
  for (const char of value) h = (h * 31 + char.charCodeAt(0)) >>> 0;
  return h;
}
