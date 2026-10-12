import Link from "next/link";
import { Cover } from "@/components/cover";
import { PillLink, TabbedCard, TickDivider } from "@/components/ui";
import { getAllGenres, getFeaturedPosts } from "@/lib/posts";
import { categories } from "@/lib/site";

export function Sidebar() {
  const [lead, ...others] = getFeaturedPosts().slice(0, 4);
  const genres = getAllGenres();

  return (
    <aside className="flex flex-col gap-8">
      {lead && (
        <TabbedCard title="Featured posts">
          <Link href={`/posts/${lead.slug}`} className="group block text-center">
            <Cover
              post={lead}
              sizes="(min-width: 1024px) 300px, 100vw"
              className="aspect-[16/10] rounded-sm border-2 border-ink shadow-hard-sm"
            />
            <p className="mt-3 text-sm leading-snug font-extrabold group-hover:underline">
              {lead.title}
            </p>
          </Link>
          {others.length > 0 && (
            <>
              <TickDivider />
              <ul className="flex flex-col gap-3">
                {others.map((post) => (
                  <li key={post.slug}>
                    <Link href={`/posts/${post.slug}`} className="group flex items-center gap-3">
                      <Cover
                        post={post}
                        sizes="48px"
                        showScore={false}
                        className="size-12 shrink-0 rounded-full border-2 border-ink"
                      />
                      <span className="text-xs leading-snug font-extrabold group-hover:underline">
                        {post.title}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </TabbedCard>
      )}

      {genres.length > 0 && (
        <TabbedCard title="Genres">
          <ul className="flex flex-col gap-2">
            {genres.map((genre) => (
              <li key={genre.slug}>
                <PillLink href={`/genre/${genre.slug}`}>{genre.name}</PillLink>
              </li>
            ))}
          </ul>
        </TabbedCard>
      )}

      <TabbedCard title="Categories">
        <ul className="flex flex-col gap-2">
          {categories.map((category) => (
            <li key={category.slug}>
              <PillLink href={`/category/${category.slug}`}>{category.name}</PillLink>
            </li>
          ))}
        </ul>
      </TabbedCard>
    </aside>
  );
}

export function WithSidebar({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto grid w-full max-w-5xl gap-8 px-4 lg:grid-cols-3 lg:items-start">
      <div className="min-w-0 lg:col-span-2">{children}</div>
      <Sidebar />
    </div>
  );
}
