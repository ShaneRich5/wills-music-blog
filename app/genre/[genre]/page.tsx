import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostGrid } from "@/components/post-card";
import { WithSidebar } from "@/components/sidebar";
import { PageTitle } from "@/components/ui";
import { getAllGenres, getPostsByGenre } from "@/lib/posts";

export function generateStaticParams() {
  return getAllGenres().map((genre) => ({ genre: genre.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/genre/[genre]">): Promise<Metadata> {
  const { genre: slug } = await params;
  const genre = getAllGenres().find((g) => g.slug === slug);
  return genre ? { title: genre.name } : {};
}

export default async function GenrePage({ params }: PageProps<"/genre/[genre]">) {
  const { genre: slug } = await params;
  const genre = getAllGenres().find((g) => g.slug === slug);
  if (!genre) notFound();

  return (
    <WithSidebar>
      <PageTitle>{genre.name}</PageTitle>
      <PostGrid posts={getPostsByGenre(genre.slug)} />
    </WithSidebar>
  );
}
