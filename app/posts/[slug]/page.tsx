import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Cover } from "@/components/cover";
import { Prose } from "@/components/prose";
import { ReviewBox, YouTubeEmbed } from "@/components/review-box";
import { WithSidebar } from "@/components/sidebar";
import { Card, DateBar, PillLink } from "@/components/ui";
import { getAllPosts, getPost, slugify } from "@/lib/posts";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/posts/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      images: post.cover ? [post.cover] : undefined,
    },
  };
}

export default async function PostPage({ params }: PageProps<"/posts/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  return (
    <WithSidebar>
      <Card as="article">
        <DateBar post={post} />
        <div className="flex flex-col gap-8 p-5 sm:p-8">
          <header className="text-center">
            <h1 className="text-3xl leading-tight font-extrabold text-balance sm:text-4xl">
              {post.title}
            </h1>
            <p className="mt-3 text-[11px] font-extrabold tracking-wide uppercase">
              By {post.author}
            </p>
          </header>

          {post.review ? (
            <ReviewBox post={post} review={post.review} />
          ) : (
            <Cover
              post={post}
              sizes="(min-width: 1024px) 640px, 100vw"
              className="aspect-video rounded-sm border-2 border-ink shadow-hard-sm"
              eager
            />
          )}

          {post.youtube && <YouTubeEmbed id={post.youtube} title={post.title} />}

          <Prose html={post.html} />

          {post.genres.length > 0 && (
            <ul className="flex flex-wrap gap-2 border-t-2 border-ink pt-6">
              {post.genres.map((genre) => (
                <li key={genre}>
                  <PillLink href={`/genre/${slugify(genre)}`}>{genre}</PillLink>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Card>
    </WithSidebar>
  );
}
