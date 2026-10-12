# Will's Music Blog

A music review blog built with Next.js. Every post is a Markdown file in [`content/posts`](content/posts). Every page is built ahead of time, so hosting on Vercel's free Hobby plan costs nothing.

## Adding a post

1. Create a new file in `content/posts`. The file name becomes the URL, so `my-new-review.md` is published at `/posts/my-new-review`.
2. Start the file with a frontmatter block between `---` lines, then write the post in Markdown below it.
3. Commit the file to `main`. Vercel rebuilds and publishes the site in about a minute.

You can do all of this in the GitHub website ("Add file → Create new file"), with no local setup.

```markdown
---
title: Artist - Album Name
date: 2026-10-09                # sets the post order, newest first
author: Will
category: album-reviews         # album-reviews | track-reviews | news | interviews | opinion | lists
genres: [Rock]                  # any names you like; each one gets its own page
excerpt: One or two sentences shown on the homepage and in search results.
featured: true                  # optional: shows in the homepage hero and the sidebar
cover: /images/my-cover.jpg     # optional: file in public/images (otherwise placeholder art is generated)
youtube: VIDEO_ID               # optional: the part after "v=" in a YouTube URL
review:                         # optional: only for reviews
  artist: Artist
  album: Album Name             # or `track: Song Name` for a track review
  label: Record Label
  released: 2026-10-03
  score: 8                      # out of 10
  favTracks: [Song One, Song Two]
  leastFavTrack: Song Three
---

The review starts here. Use **bold**, _italics_, [links](https://example.com),

## Subheadings

> and pull quotes.
```

If a post is missing a required field (`title`, `date`, `category`, `excerpt`) or uses an unknown category, the build fails with a message naming the file. The live site stays on the previous version until the post is fixed.

## Changing the site name, nav and links

Edit [`lib/site.ts`](lib/site.ts).

## Running locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.
