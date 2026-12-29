import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import BlogPost from "@/screens/BlogPost";
import { type CleveNote, fetchNoteByPath } from "@/lib/cleve";
import { absoluteUrl, createMetadata, excerpt } from "@/lib/seo";

export const dynamic = "force-dynamic";

type BlogPostPageProps = {
  params: Promise<{
    id: string;
  }>;
};

/** Next leaves non-ASCII slugs percent-encoded in params. */
function decodePath(path: string) {
  try {
    return decodeURIComponent(path);
  } catch {
    return path;
  }
}

const postDescription = (note: CleveNote) => note.seoDescription ?? excerpt(note.excerpt);

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const path = decodePath((await params).id);
  const note = await fetchNoteByPath(path).catch(() => null);

  if (!note) {
    return createMetadata({
      title: "Writing — Ashvin Praveen",
      description: "Writing by Ashvin Praveen on AI, startups, building, and learning in public.",
      path: `/blog/${path}`,
      type: "article",
    });
  }

  return createMetadata({
    title: `${note.seoTitle || note.title || "Untitled"} — Ashvin Praveen`,
    description: postDescription(note),
    path: `/blog/${path}`,
    type: "article",
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const path = decodePath((await params).id);
  // Undefined when Cleve can't be reached: the browser then tries again.
  const note = await fetchNoteByPath(path).catch(() => undefined);

  if (note === null) notFound();
  if (note && note.slug !== path) {
    permanentRedirect(`/blog/${encodeURIComponent(note.slug)}`);
  }

  const postJsonLd = note
    ? {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: note.title || "Untitled",
        description: postDescription(note),
        url: absoluteUrl(`/blog/${path}`),
        image: absoluteUrl("/og-image.png"),
        datePublished: note.createdAt ? new Date(note.createdAt).toISOString() : undefined,
        dateModified: note.updatedAt ? new Date(note.updatedAt).toISOString() : undefined,
        author: {
          "@type": "Person",
          name: "Ashvin Praveen",
          url: absoluteUrl("/"),
        },
        publisher: {
          "@type": "Person",
          name: "Ashvin Praveen",
          url: absoluteUrl("/"),
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": absoluteUrl(`/blog/${path}`),
        },
      }
    : null;

  return (
    <>
      {postJsonLd && (
        <JsonLd id="blog-post-json-ld" data={postJsonLd} />
      )}
      <BlogPost path={path} initialNote={note} />
    </>
  );
}
