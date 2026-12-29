import { isBlogEnabled } from "@/lib/features";

/**
 * Posts come from Cleve's public posts API: everything published at
 * cleve.ai/@handle. It needs no key and allows any origin, so the server and
 * the browser both call it directly. Posts kept in a Cleve database also carry
 * its properties, which set the slug, date, category and SEO text below.
 * Docs: https://docs.cleve.ai/developers/api#published-posts
 */
const CLEVE_API_URL =
  process.env.NEXT_PUBLIC_CLEVE_API_URL || "https://app.cleve.ai/api/v1";
const CLEVE_HANDLE = process.env.NEXT_PUBLIC_CLEVE_HANDLE || "ashvinpraveen";
const PAGE_SIZE = 50;

/** The database properties the blog reads, by their names in Cleve. */
const PROPERTY = {
  slug: "URL slug",
  oldSlugs: "Old slugs",
  date: "Date",
  category: "Category",
  seoTitle: "SEO title",
  seoDescription: "SEO description",
} as const;

export interface CleveNote {
  id: string;
  /** The post's path under /blog: its "URL slug", or its id without one. */
  slug: string;
  /** Earlier slugs, which redirect to the current one. */
  oldSlugs: string[];
  title: string;
  excerpt: string;
  categories: string[];
  seoTitle?: string;
  seoDescription?: string;
  /** The body as Markdown, on a single post only. */
  content?: string;
  /** The "Date" property, or when the post was published without one. */
  createdAt: number | null;
  updatedAt: number | null;
}

type PropertyValue = string | number | boolean | string[];

type CleveApiPost = {
  id: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  updatedAt: string;
  markdown?: string;
  properties?: Record<string, PropertyValue>;
};

class CleveApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

const text = (value: PropertyValue | undefined) =>
  typeof value === "string" ? value.trim() : "";

/** Undoes percent-encoding, as in "caf%C3%A9", leaving malformed text alone. */
export function decodePath(path: string) {
  try {
    return decodeURIComponent(path);
  } catch {
    return path;
  }
}

/** "/blog/New Blog!" and "new-blog" both become "new-blog". */
const toSlug = (value: string) =>
  (value.split("/").filter(Boolean).pop() ?? "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");

/** A day ("2027-01-10"), an exact time, or a "start/end" pair of times. */
function toTimestamp(value: string): number | null {
  const start = value.split("/")[0];
  // 10:00 UTC is the same calendar day from Hawaii to New Zealand.
  const time = Date.parse(
    /^\d{4}-\d{2}-\d{2}$/.test(start) ? `${start}T10:00:00Z` : start,
  );
  return Number.isNaN(time) ? null : time;
}

function toNote(post: CleveApiPost): CleveNote {
  const properties = post.properties ?? {};
  const category = properties[PROPERTY.category];

  return {
    id: post.id,
    slug: toSlug(text(properties[PROPERTY.slug])) || post.id,
    oldSlugs: text(properties[PROPERTY.oldSlugs])
      .split(/[\s,]+/)
      .map((slug) => toSlug(decodePath(slug)))
      .filter(Boolean),
    title: post.title,
    excerpt: post.excerpt,
    categories: Array.isArray(category) ? category : [text(category)].filter(Boolean),
    seoTitle: text(properties[PROPERTY.seoTitle]) || undefined,
    seoDescription: text(properties[PROPERTY.seoDescription]) || undefined,
    content: post.markdown,
    createdAt: toTimestamp(text(properties[PROPERTY.date])) ?? Date.parse(post.publishedAt),
    updatedAt: Date.parse(post.updatedAt),
  };
}

async function cleveGet<T>(path: string): Promise<T> {
  const res = await fetch(`${CLEVE_API_URL}/sites/${CLEVE_HANDLE}${path}`);
  const payload = await res.json().catch(() => null);

  if (!res.ok) {
    const message =
      payload && typeof payload === "object" && "error" in payload
        ? String((payload as { error: unknown }).error)
        : `Cleve API error: ${res.status}`;
    throw new CleveApiError(message, res.status);
  }

  return payload as T;
}

/** Every published post, newest first. */
export async function fetchNotes(): Promise<CleveNote[]> {
  if (!isBlogEnabled) return [];

  const notes: CleveNote[] = [];
  let cursor: string | null = null;
  do {
    const params = new URLSearchParams({ limit: String(PAGE_SIZE) });
    if (cursor) params.set("cursor", cursor);
    const page: { data: CleveApiPost[]; nextCursor: string | null } =
      await cleveGet(`/posts?${params}`);
    notes.push(...page.data.map(toNote));
    cursor = page.nextCursor;
  } while (cursor);

  // If two posts share a slug, the one published first keeps it. A slug can't
  // be another post's id, so links by id always reach their own post.
  const taken = new Set(notes.map((note) => note.id));
  for (const note of [...notes].reverse()) {
    if (note.slug === note.id) continue;
    if (taken.has(note.slug)) note.slug = note.id;
    taken.add(note.slug);
  }

  return notes.sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0));
}

export async function fetchNote(id: string): Promise<CleveNote> {
  if (!isBlogEnabled) {
    return {
      id,
      slug: id,
      oldSlugs: [],
      title: "",
      excerpt: "",
      categories: [],
      createdAt: null,
      updatedAt: null,
    };
  }

  const { data } = await cleveGet<{ data: CleveApiPost }>(
    `/posts/${encodeURIComponent(id)}`,
  );
  return toNote(data);
}

/**
 * The post at /blog/<path>, where path is its slug, its id or an old slug.
 * Null when there is no such post. Compare `slug` with the path to redirect.
 */
export async function fetchNoteByPath(path: string): Promise<CleveNote | null> {
  if (!isBlogEnabled) return null;

  let notes: CleveNote[];
  try {
    notes = await fetchNotes();
  } catch (listError) {
    // Without the list only ids can be looked up. If that fails too, it's an
    // outage rather than a missing post.
    try {
      return { ...(await fetchNote(path)), slug: path };
    } catch {
      throw listError;
    }
  }

  const match =
    notes.find((note) => note.slug === path) ??
    notes.find((note) => note.id === path) ??
    notes.find((note) => note.oldSlugs.includes(path));

  try {
    // A post missing from the cached list can still be opened by its id.
    const note = await fetchNote(match?.id ?? path);
    return { ...note, slug: match?.slug ?? path };
  } catch (error) {
    if (error instanceof CleveApiError && [400, 404].includes(error.status)) return null;
    throw error;
  }
}
