import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostGrid } from "@/components/post-card";
import { WithSidebar } from "@/components/sidebar";
import { PageTitle } from "@/components/ui";
import { getPostsByCategory } from "@/lib/posts";
import { categories } from "@/lib/site";

export function generateStaticParams() {
  return categories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/category/[category]">): Promise<Metadata> {
  const { category: slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  return category ? { title: category.name } : {};
}

export default async function CategoryPage({
  params,
}: PageProps<"/category/[category]">) {
  const { category: slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();

  return (
    <WithSidebar>
      <PageTitle>{category.name}</PageTitle>
      <PostGrid posts={getPostsByCategory(category.slug)} />
    </WithSidebar>
  );
}
