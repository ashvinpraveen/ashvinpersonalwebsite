/** Cleve exports an embedded YouTube video as `:::youtube {src="…" start="0"} :::`. */
const YOUTUBE_BLOCK = /^[ \t]*:::youtube[ \t]*\{([^}\n]*)\}\s*:::[ \t]*$/gm;

const readAttribute = (attributes: string, name: string) =>
  attributes.match(new RegExp(`(?:^|\\s)${name}="([^"]*)"`))?.[1];

const youtubeId = (src: string) => {
  let url: URL;
  try {
    url = new URL(src);
  } catch {
    return null;
  }

  const host = url.hostname.replace(/^(www|m|music)\./, "");
  const segments = url.pathname.split("/").filter(Boolean);
  let id: string | null | undefined;
  if (host === "youtu.be") {
    id = segments[0];
  } else if (host === "youtube.com" || host === "youtube-nocookie.com") {
    id = ["embed", "shorts", "live"].includes(segments[0])
      ? segments[1]
      : url.searchParams.get("v");
  }

  return id && /^[\w-]{11}$/.test(id) ? id : null;
};

/** Turns Cleve's YouTube blocks into players. A block without a valid video is removed. */
export const embedVideos = (markdown: string) =>
  markdown.replace(YOUTUBE_BLOCK, (_block, attributes: string) => {
    const id = youtubeId(readAttribute(attributes, "src") ?? "");
    if (!id) return "";

    const start = Number.parseInt(readAttribute(attributes, "start") ?? "", 10);
    const query = start > 0 ? `?start=${start}` : "";
    return `\n<iframe src="https://www.youtube-nocookie.com/embed/${id}${query}" title="YouTube video"></iframe>\n`;
  });
