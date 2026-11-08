import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Prose } from "@/components/prose";
import { Card, Container, DateBar } from "@/components/ui";
import { getAllPosts, getPost } from "@/lib/posts";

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
    },
  };
}

export default async function PostPage({ params }: PageProps<"/posts/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  return (
    <Container narrow>
      <Card as="article">
        <DateBar date={post.date} />
        <div className="flex flex-col gap-8 p-5 sm:p-8">
          <h1 className="text-center text-3xl leading-tight font-extrabold text-balance sm:text-4xl">
            {post.title}
          </h1>
          <Prose html={post.html} />
        </div>
      </Card>
    </Container>
  );
}
