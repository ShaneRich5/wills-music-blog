import Link from "next/link";
import { MailIcon, socialIcons } from "@/components/icons";
import { Card } from "@/components/ui";
import { nav, site } from "@/lib/site";

// Two-line wordmark: white letters with a black outline and offset shadow.
export function Logo() {
  const [first, ...rest] = site.name.split(" ");
  return (
    <span className="inline-flex flex-col items-center font-logo leading-[0.9] text-white uppercase text-shadow-sticker">
      <span className="text-lg tracking-[0.2em] sm:text-2xl">{first}</span>
      <span className="text-2xl tracking-wider sm:text-4xl">{rest.join(" ")}</span>
    </span>
  );
}

export function Header() {
  const socials = Object.entries(site.social).filter(([, url]) => url);
  return (
    <header className="relative mx-auto w-full max-w-5xl px-4 pt-6 pb-10 before:absolute before:top-0 before:left-4 before:h-7 before:w-0.5 before:bg-ink after:absolute after:top-0 after:right-4 after:h-7 after:w-0.5 after:bg-ink">
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 sm:gap-6">
        <ul className="flex justify-self-end gap-2 sm:gap-3">
          {socials.map(([name, url]) => {
            const Icon = socialIcons[name];
            return (
              <li key={name}>
                <a href={url} aria-label={name} rel="me noopener" className="hover:text-muted">
                  {Icon ? <Icon /> : name}
                </a>
              </li>
            );
          })}
        </ul>
        <Link href="/" aria-label={`${site.name} home`} className="transition-transform hover:-rotate-2">
          <Logo />
        </Link>
        <a
          href={`mailto:${site.contactEmail}`}
          className="flex items-center gap-1.5 justify-self-start border-l-2 border-ink pl-3 text-[11px] font-extrabold uppercase hover:text-muted"
        >
          <MailIcon />
          <span className="hidden sm:inline">Contact</span>
        </a>
      </div>

      <nav aria-label="Main" className="mt-8 flex justify-center">
        <Card className="flex items-center gap-3 px-3 py-2">
          <span className="hidden h-0.5 w-4 bg-ink sm:block" aria-hidden />
          <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-[11px] font-extrabold tracking-wide uppercase">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:underline hover:decoration-accent hover:decoration-2">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <span className="hidden h-0.5 w-4 bg-ink sm:block" aria-hidden />
        </Card>
      </nav>
    </header>
  );
}
