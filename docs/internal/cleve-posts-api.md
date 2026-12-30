# Cleve Posts API

Last updated: 2026-12-29

## Where posts come from

The blog shows the docs Ashvin publishes at `https://cleve.ai/@ashvinpraveen`. `src/lib/cleve.ts` reads them from Cleve's public posts API. The server pages and the browser both call it directly: it needs no key and allows any origin.

```text
GET https://app.cleve.ai/api/v1/sites/ashvinpraveen/posts?limit=50&cursor=<nextCursor>
GET https://app.cleve.ai/api/v1/sites/ashvinpraveen/posts/<postId>
GET https://app.cleve.ai/api/v1/sites/ashvinpraveen/rss
```

- The list is newest published first. `fetchNotes` follows `nextCursor` until it is `null`, 50 posts at a time.
- A post has `id`, `title`, `excerpt`, `url`, `imageUrl`, `publishedAt` and `updatedAt` (ISO strings) and `author`. A single post also has `markdown`: the body without the title heading, which `RichMarkdown` renders. Cleve writes an embedded YouTube video as `:::youtube {src="…"} :::`, which `src/lib/videoEmbeds.ts` turns into a player.
- Responses are cached for five minutes on Cleve's CDN, so an edit in Cleve shows on the site within about five minutes.
- Full reference: https://docs.cleve.ai/developers/api#published-posts

## Database properties

Posts kept in a Cleve database come with their values under `properties`. The names are set in `PROPERTY` in `src/lib/cleve.ts`, so rename them there too if they change in Cleve.

| Property | What the blog does with it |
| --- | --- |
| `URL slug` | The post's address: `new-blog` gives `/blog/new-blog`. Without one, the address uses the post's id. |
| `Old slugs` | Earlier slugs, separated by commas or spaces. They redirect to the current one. |
| `Date` | The date shown and sorted by. Without one, it's the day you published. |
| `Category` | Shown next to the date. |
| `SEO title`, `SEO description` | The page title and description for search engines and link previews. Without them, the title and opening words. |

- `fetchNoteByPath` resolves `/blog/<path>` by slug, then id, then old slug. Ids and old slugs get a permanent redirect to the current slug, and an unknown path is a 404.
- If two posts share a slug, the one published first keeps it and the other uses its id.
- View counts stay keyed by post id.
- `Status` is ignored: publishing to the profile is what puts a post on the blog. Every published post shows, in a database or not.
- A published post's properties are public in the API, apart from ones that name people.

## Settings

```bash
NEXT_PUBLIC_CLEVE_HANDLE=ashvinpraveen                 # default; forks set their own handle
NEXT_PUBLIC_CLEVE_API_URL=https://app.cleve.ai/api/v1  # default; point at a local or preview Cleve to test
```

Both are read when the site is built, so redeploy after changing them on Vercel.

## History

Until November 2026 the site read posts through a `/cleve-proxy` HTTP action in this repo's Convex deployment, which called Cleve's internal Convex queries and converted the editor JSON to Markdown itself. The posts API replaced it, and the proxy was removed. Convex now serves only view counts, chat, postcards, run club, music and admin.

Check the live API:

```bash
curl -s 'https://app.cleve.ai/api/v1/sites/ashvinpraveen/posts?limit=3' | head -c 600
```
