import Link from "next/link";
import { Card } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-4 py-12">
      <Card className="flex flex-col items-center gap-4 px-6 py-10 text-center">
        <p className="rounded-md border-2 border-ink bg-accent px-3 text-xl font-extrabold shadow-hard-sm">
          404
        </p>
        <h1 className="text-3xl font-extrabold">This track got skipped</h1>
        <p>The page you were looking for doesn’t exist.</p>
        <Link
          href="/"
          className="rounded-full border-2 border-ink bg-accent px-5 py-2 text-xs font-extrabold tracking-wide uppercase shadow-hard-sm hover:bg-white"
        >
          Back to the homepage
        </Link>
      </Card>
    </div>
  );
}
