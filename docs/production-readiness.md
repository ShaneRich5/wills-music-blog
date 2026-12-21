# Production readiness audit

Audited 2026-12-21 against `main` at `4c5fc30`. Site: https://wills-music-blog.vercel.app ("Play The Songs").

Ranks: **blocker** (fix before launch), **should** (fix soon), **nice** (when convenient).

## Summary

The code is production-ready: it builds, every page is static, there is no backend, no secrets and no
forms. The site itself is **not ready to launch**: the name, description, About text, contact email and
social links are still placeholders, and the posts include a lorem-ipsum test post. Those are content
decisions for Will and the owner; nothing in the content was changed in this pass.

## Checks run

| Check | Result |
| --- | --- |
| `npm ci` (Node 24) | OK |
| `npm run lint` | OK |
| `tsc --noEmit` | OK after `next typegen` (fails on a fresh clone without it: `PageProps`/`LayoutProps` are generated types) |
| `npm run build` | OK with Google fonts stubbed (the audit sandbox can't reach Google Fonts). Vercel builds `main` |
| `npm audit` | 3 (1 critical, 1 high, 1 moderate), all in the lint toolchain. Fixed in PR #21 |
| gitleaks 8.30.1 over full history (11 commits) | No leaks |

## Findings

### Content (owner and client)

- **blocker**: `lib/site.ts` placeholders: description "Placeholder description — replace me",
  `contactEmail: hello@example.com`, social links to the bare YouTube/Instagram/X homepages.
- **blocker**: `app/about/page.tsx` is placeholder text.
- **blocker**: `content/posts/qui-eu-dolores-eos.md` is a lorem-ipsum post dated 1987 and published
  (`draft: false`), created as a Pages CMS test. Delete it or set `draft: true` in Pages CMS.
- **should**: the other posts look like sample reviews of fictional artists. Confirm which are real
  before launch.

### Security

- OK: no environment variables, API routes, forms or third-party scripts. No secrets in history.
- **should** (PR #21): `npm audit` findings in dev dependencies (cross-spawn, minimatch, semver).
- **nice**: posts are Markdown rendered by `marked` without sanitising, so raw HTML in a post is
  published as-is. Fine while only Will and the owner can edit through Pages CMS; revisit if more
  editors are added.
- **should** (owner): Pages CMS has write access to the repo. Keep its collaborator list to Will.

### CI and deployment

- **should** (PR #23): no CI workflow; only Vercel's build checks `main`. PR adds lint, type check,
  build and a gitleaks scan on pushes to `main` and by hand.
- OK: Dependabot weekly, minor/patch grouped.
- Open Dependabot PRs: #13 (@types/node 26), #14 (TypeScript 7), #16 (ESLint 10), #18 (owner's
  roll-up of #13/#14/#16/#17), #19 (minor/patch group). All have green Vercel previews. TypeScript 7
  isn't supported by `typescript-eslint` yet, so #14 and #18 are expected to break lint; the
  `astoriatrashclub` repo pins TypeScript below 6.1 for this reason.
- Deploy docs: README covers Pages CMS and Vercel's auto-deploy. Hosting is Vercel Hobby, which is for
  non-commercial use; if the blog earns money (ads, affiliate links, paid promos) it needs a Pro plan.

### SEO

- **should** (PR #22): no `robots.txt`, sitemap or `metadataBase` (Open Graph URLs were relative). PR
  adds them; set `NEXT_PUBLIC_SITE_URL` in Vercel once there's a custom domain.
- OK: per-post titles, descriptions and Open Graph article metadata.
- **nice**: no Open Graph image; posts share without a picture.

### Accessibility

- OK: `lang="en"`, labelled nav and icon links, decorative elements `aria-hidden`, one `h1` per page.
  Not tested with a screen reader or Lighthouse.

### Performance

- OK: all pages prerendered; fonts self-hosted by `next/font`. No images yet.

### Privacy

- OK: no analytics, cookies or forms. A privacy page isn't required today; add one if analytics, ads or
  a newsletter are added.

### Links

- Internal links are generated from the post list. External links are the placeholder social links
  above.

## Only the owner or the client can do

- Replace the placeholder site text, contact email and social links; remove the test post.
- Pick a domain, connect it in Vercel and set `NEXT_PUBLIC_SITE_URL`.
- Confirm the Vercel plan fits how the blog will be used.
- Decide on the open Dependabot PRs.
