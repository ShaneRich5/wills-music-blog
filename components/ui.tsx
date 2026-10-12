import Link from "next/link";
import { ArrowIcon, CalendarIcon } from "@/components/icons";
import { categoryName, formatDate } from "@/lib/format";
import type { Post } from "@/lib/posts";

// White box with a black border and a flat drop shadow.
export function Card({
  as: Tag = "div",
  className = "",
  children,
}: {
  as?: "div" | "article" | "section";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Tag className={`rounded-sm border-2 border-ink bg-white shadow-hard ${className}`}>
      {children}
    </Tag>
  );
}

// Sidebar box with a black label tab along its top edge.
export function TabbedCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card as="section" className="relative px-4 pt-10 pb-5">
      <h2 className="absolute -top-0.5 left-1/2 w-3/4 -translate-x-1/2 bg-ink py-1 text-center text-[10px] font-semibold tracking-wider text-white uppercase">
        {title}
      </h2>
      {children}
    </Card>
  );
}

// "📅 OCT 10, 2026 — NEWS" strip at the top of each card.
export function DateBar({ post }: { post: Post }) {
  return (
    <div className="flex items-center justify-center gap-2 border-b-2 border-ink px-3 py-2 text-[11px] font-extrabold tracking-wide uppercase">
      <CalendarIcon />
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <span className="h-0.5 w-5 bg-accent" aria-hidden />
      <Link href={`/category/${post.category}`} className="hover:underline">
        {categoryName(post.category)}
      </Link>
    </div>
  );
}

// Rounded pill link with a yellow arrow button on the right.
export function PillLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="flex items-center justify-between gap-2 rounded-full border-2 border-ink bg-white py-0.5 pr-0.5 pl-3 text-[11px] font-extrabold tracking-wide uppercase transition-colors hover:bg-accent"
    >
      {children}
      <span className="grid size-5 shrink-0 place-items-center rounded-full border-2 border-ink bg-accent">
        <ArrowIcon className="size-2.5" />
      </span>
    </Link>
  );
}

// Heading box for list pages, styled like the main nav.
export function PageTitle({ children }: { children: React.ReactNode }) {
  return (
    <Card className="mb-8 flex items-center justify-center gap-4 px-4 py-3">
      <span className="h-0.5 w-6 bg-ink" aria-hidden />
      <h1 className="text-center text-xl font-extrabold uppercase">{children}</h1>
      <span className="h-0.5 w-6 bg-ink" aria-hidden />
    </Card>
  );
}

// Ticked divider used between sidebar sections.
export function TickDivider() {
  return (
    <div
      aria-hidden
      className="mx-auto my-4 h-2 w-20 bg-[repeating-linear-gradient(90deg,var(--color-ink)_0_2px,transparent_2px_6px)]"
    />
  );
}
