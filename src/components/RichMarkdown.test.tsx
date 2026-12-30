import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import RichMarkdown from "@/components/RichMarkdown";

const block = (src: string, start = "0") =>
  `:::youtube {src="${src}" width="640" height="480" start="${start}"} :::`;

const iframeSrc = (markdown: string) =>
  render(<RichMarkdown>{markdown}</RichMarkdown>).container.querySelector("iframe")?.getAttribute("src");

describe("YouTube blocks from Cleve", () => {
  it("renders a player and keeps the text after it", () => {
    const { container } = render(
      <RichMarkdown>{`${block("https://youtu.be/9C9BfaGgDDM?is=abc")}\n\nA **great** documentary`}</RichMarkdown>,
    );
    expect(container.querySelector("iframe")?.getAttribute("src")).toBe(
      "https://www.youtube-nocookie.com/embed/9C9BfaGgDDM",
    );
    expect(container.querySelector("strong")?.textContent).toBe("great");
    expect(container.textContent).not.toContain(":::");
  });

  it.each([
    "https://www.youtube.com/watch?v=9C9BfaGgDDM&t=5",
    "https://m.youtube.com/shorts/9C9BfaGgDDM",
    "https://www.youtube.com/embed/9C9BfaGgDDM",
  ])("reads the video from %s", (src) => {
    expect(iframeSrc(block(src, "30"))).toBe(
      "https://www.youtube-nocookie.com/embed/9C9BfaGgDDM?start=30",
    );
  });

  it("does not embed other sites", () => {
    expect(iframeSrc(block("https://example.com/watch?v=9C9BfaGgDDM"))).toBeUndefined();
  });
});
