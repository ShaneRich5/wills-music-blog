import Link from "next/link";
import { Logo } from "@/components/header";
import { Card } from "@/components/ui";
import { site } from "@/lib/site";

const linkClass =
  "inline-block rounded-full border-2 border-ink bg-white px-3 py-0.5 text-[11px] font-extrabold tracking-wide uppercase hover:bg-accent";

export function Footer() {
  const socials = Object.entries(site.social).filter(([, url]) => url);
  return (
    <footer className="mx-auto mt-8 w-full max-w-5xl px-4 pb-10">
      <Card className="flex flex-col items-center gap-4 px-6 py-8 text-center">
        <Link href="/" aria-label={`${site.name} home`}>
          <Logo />
        </Link>
        <p className="text-sm font-semibold">{site.tagline}</p>
        <ul className="flex flex-wrap justify-center gap-2">
          <li>
            <Link href="/about" className={linkClass}>
              About
            </Link>
          </li>
          <li>
            <a href={`mailto:${site.contactEmail}`} className={linkClass}>
              Contact
            </a>
          </li>
          {socials.map(([name, url]) => (
            <li key={name}>
              <a href={url} rel="me noopener" className={linkClass}>
                {name}
              </a>
            </li>
          ))}
        </ul>
      </Card>
    </footer>
  );
}
