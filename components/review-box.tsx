import { Cover } from "@/components/cover";
import { formatDate } from "@/lib/format";
import type { Post, Review } from "@/lib/posts";

export function ReviewBox({ post, review }: { post: Post; review: Review }) {
  const details = [
    ["Artist", review.artist],
    ["Album", review.album],
    ["Track", review.track],
    ["Label", review.label],
    ["Released", review.released && formatDate(review.released)],
    ["Genre", post.genres.join(", ")],
  ].filter((row): row is [string, string] => Boolean(row[1]));

  return (
    <section className="grid gap-5 rounded-sm border-2 border-ink bg-page p-4 sm:grid-cols-[200px_1fr]">
      <Cover
        post={post}
        sizes="(min-width: 640px) 200px, 100vw"
        className="aspect-square rounded-sm border-2 border-ink shadow-hard-sm"
        eager
        showScore={false}
      />
      <div className="flex flex-col gap-3 text-sm">
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
          {details.map(([label, value]) => (
            <div key={label} className="contents">
              <dt className="text-[11px] leading-5 font-extrabold tracking-wide uppercase">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        {review.favTracks && review.favTracks.length > 0 && (
          <p>
            <span className="text-[11px] font-extrabold tracking-wide uppercase">Fav tracks: </span>
            {review.favTracks.join(", ")}
          </p>
        )}
        {review.leastFavTrack && (
          <p>
            <span className="text-[11px] font-extrabold tracking-wide uppercase">Least fav track: </span>
            {review.leastFavTrack}
          </p>
        )}

        {review.score !== undefined && (
          <p className="mt-auto self-start rounded-md border-2 border-ink bg-accent px-4 py-1 font-extrabold shadow-hard-sm">
            <span className="text-3xl">{review.score}</span>
            <span className="text-base">/10</span>
          </p>
        )}
      </div>
    </section>
  );
}

export function YouTubeEmbed({ id, title }: { id: string; title: string }) {
  return (
    <div className="aspect-video overflow-hidden rounded-sm border-2 border-ink bg-ink shadow-hard-sm">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}`}
        title={title}
        loading="lazy"
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        className="h-full w-full"
      />
    </div>
  );
}
