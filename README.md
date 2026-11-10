# Play The Songs

A music review blog built with Next.js. Every post is a Markdown file in [`content/posts`](content/posts). Every page is built ahead of time, so hosting on Vercel's free Hobby plan costs nothing.

## Editing posts with Pages CMS

Will edits posts in [Pages CMS](https://pagescms.org), a free editor that saves straight to this repo, so he never touches GitHub. [`.pages.yml`](.pages.yml) defines the post form.

One-time setup (needs a GitHub account with access to this repo):

1. Sign in at [app.pagescms.org](https://app.pagescms.org) with GitHub and install the Pages CMS GitHub app on this repo.
2. Open the repo in Pages CMS and invite Will as a collaborator by email. He doesn't need a GitHub account.

After that, Will opens Pages CMS, goes to **Posts**, and clicks **New** or edits a post. New posts start as drafts, which stay off the site. When he switches **Draft** off and saves, Vercel rebuilds the site and the post is live in about a minute.

## Adding a post by hand

1. Create a new file in `content/posts`. The file name becomes the URL, so `my-new-post.md` is published at `/posts/my-new-post`.
2. Start the file with a frontmatter block between `---` lines, then write the post in Markdown below it.
3. Commit the file to `main`. Vercel rebuilds and publishes the site in about a minute.

You can do all of this in the GitHub website ("Add file → Create new file"), with no local setup.

```markdown
---
title: My post title
date: 2026-10-09    # sets the post order, newest first
draft: true         # optional; leaves the post off the site until removed or set to false
---

The post starts here. Use **bold**, _italics_, [links](https://example.com),

## Subheadings

> and pull quotes.
```

The homepage card shows the first couple of sentences of the post. If a published post (not a draft) is missing `title` or `date`, the build fails with a message naming the file. The live site stays on the previous version until the post is fixed.

## Changing the site name, nav and links

Edit [`lib/site.ts`](lib/site.ts).

## Running locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.
