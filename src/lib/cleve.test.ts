import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchNote, fetchNoteByPath, fetchNotes } from "./cleve";

const post = (id: string, day: number, properties: Record<string, unknown> = {}) => ({
  id,
  title: `Post ${id}`,
  excerpt: `About ${id}.`,
  url: `https://cleve.ai/@ashvinpraveen/${id}`,
  imageUrl: `https://cleve.ai/@ashvinpraveen/${id}/opengraph-image`,
  publishedAt: `2026-11-${String(day).padStart(2, "0")}T00:00:00.000Z`,
  updatedAt: `2026-11-${String(day).padStart(2, "0")}T12:00:00.000Z`,
  properties,
  author: { name: "Ashvin Praveen", handle: "ashvinpraveen", imageUrl: null, url: "https://cleve.ai/@ashvinpraveen" },
});

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("fetchNotes", () => {
  it("reads every page of posts from the Cleve posts API", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(json({ data: [post("b", 20)], nextCursor: "next" }))
      .mockResolvedValueOnce(json({ data: [post("a", 10)], nextCursor: null }));
    vi.stubGlobal("fetch", fetchMock);

    const notes = await fetchNotes();

    expect(fetchMock.mock.calls.map(([url]) => url)).toEqual([
      "https://app.cleve.ai/api/v1/sites/ashvinpraveen/posts?limit=50",
      "https://app.cleve.ai/api/v1/sites/ashvinpraveen/posts?limit=50&cursor=next",
    ]);
    expect(notes).toEqual([
      {
        id: "b",
        slug: "b",
        oldSlugs: [],
        categories: [],
        title: "Post b",
        excerpt: "About b.",
        content: undefined,
        createdAt: Date.UTC(2026, 10, 20),
        updatedAt: Date.UTC(2026, 10, 20, 12),
      },
      expect.objectContaining({ id: "a", createdAt: Date.UTC(2026, 10, 10) }),
    ]);
  });

  it("reads the database properties", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        json({
          data: [
            post("a", 20, {
              Status: "Published",
              Date: "2026-12-01T09:30:00+08:00",
              Category: ["updates"],
              "URL slug": "/blog/New Blog!",
              "Old slugs": "first-try, /blog/second-try, caf%C3%A9, 100%",
              "SEO title": "An SEO title",
              "SEO description": "An SEO description",
            }),
          ],
          nextCursor: null,
        }),
      ),
    );

    expect((await fetchNotes())[0]).toMatchObject({
      slug: "new-blog",
      oldSlugs: ["first-try", "second-try", "café", "100"],
      categories: ["updates"],
      seoTitle: "An SEO title",
      seoDescription: "An SEO description",
      createdAt: Date.UTC(2026, 11, 1, 1, 30),
    });
  });

  it("sorts by Date, which can be a day or a start and end", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        json({
          data: [
            post("old", 20, { Date: "2026-01-10" }),
            post("undated", 10),
            post("new", 5, { Date: "2026-12-01T09:00:00Z/2026-12-01T10:00:00Z" }),
          ],
          nextCursor: null,
        }),
      ),
    );

    const notes = await fetchNotes();

    expect(notes.map((note) => note.id)).toEqual(["new", "undated", "old"]);
    expect(notes[0].createdAt).toBe(Date.UTC(2026, 11, 1, 9));
  });

  it("gives a shared slug to the post published first", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        json({ data: [post("b", 20, { "URL slug": "hi" }), post("a", 10, { "URL slug": "hi" })], nextCursor: null }),
      ),
    );

    expect((await fetchNotes()).map((note) => note.slug)).toEqual(["b", "hi"]);
  });

  it("doesn't let a slug take another post's id", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(json({ data: [post("b", 20), post("a", 10, { "URL slug": "b" })], nextCursor: null })),
    );

    expect((await fetchNotes()).map((note) => note.slug)).toEqual(["b", "a"]);
  });

  it("throws the API's error message", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(json({ error: "No published posts found at @x." }, 404)));

    await expect(fetchNotes()).rejects.toThrow("No published posts found at @x.");
  });
});

describe("fetchNote", () => {
  it("reads one post with its Markdown body", async () => {
    const fetchMock = vi.fn().mockResolvedValue(json({ data: { ...post("a", 10), markdown: "Hello **there**." } }));
    vi.stubGlobal("fetch", fetchMock);

    const note = await fetchNote("a");

    expect(fetchMock).toHaveBeenCalledWith("https://app.cleve.ai/api/v1/sites/ashvinpraveen/posts/a");
    expect(note).toMatchObject({ id: "a", title: "Post a", content: "Hello **there**." });
  });
});

describe("fetchNoteByPath", () => {
  const tagged = post("a", 10, { "URL slug": "current", "Old slugs": "before" });

  const stubApi = () =>
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string) => {
        if (url.includes("/posts?")) return json({ data: [tagged], nextCursor: null });
        if (url.endsWith("/posts/a")) return json({ data: { ...tagged, markdown: "Hello" } });
        return json({ error: "Post not found" }, 404);
      }),
    );

  it.each(["current", "a", "before"])("finds a post by %s", async (path) => {
    stubApi();
    expect(await fetchNoteByPath(path)).toMatchObject({ id: "a", slug: "current", content: "Hello" });
  });

  it("returns null for an unknown path", async () => {
    stubApi();
    expect(await fetchNoteByPath("nope")).toBeNull();
  });

  it("still opens a post by id when the list fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string) =>
        url.endsWith("/posts/a") ? json({ data: { ...tagged, markdown: "Hello" } }) : json({ error: "Down" }, 500),
      ),
    );
    expect(await fetchNoteByPath("a")).toMatchObject({ id: "a", slug: "a", content: "Hello" });
  });

  it("throws when Cleve is down", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(json({ error: "Down" }, 500)));
    await expect(fetchNoteByPath("current")).rejects.toThrow("Down");
  });
});
