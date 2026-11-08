import { CalendarIcon } from "@/components/icons";
import { formatDate } from "@/lib/format";

// Page-width wrapper below the header. `narrow` suits a single column of text.
export function Container({ narrow, children }: { narrow?: boolean; children: React.ReactNode }) {
  return (
    <div className={`mx-auto w-full px-4 ${narrow ? "max-w-3xl" : "max-w-5xl"}`}>{children}</div>
  );
}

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

// "📅 OCT 10, 2026" strip at the top of each card.
export function DateBar({ date }: { date: string }) {
  return (
    <div className="flex items-center justify-center gap-2 border-b-2 border-ink px-3 py-2 text-[11px] font-extrabold tracking-wide uppercase">
      <CalendarIcon />
      <time dateTime={date}>{formatDate(date)}</time>
    </div>
  );
}

// Heading box for pages, styled like the main nav.
export function PageTitle({ children }: { children: React.ReactNode }) {
  return (
    <Card className="mb-8 flex items-center justify-center gap-4 px-4 py-3">
      <span className="h-0.5 w-6 bg-ink" aria-hidden />
      <h1 className="text-center text-xl font-extrabold uppercase">{children}</h1>
      <span className="h-0.5 w-6 bg-ink" aria-hidden />
    </Card>
  );
}
