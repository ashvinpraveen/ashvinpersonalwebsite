import { describe, expect, it } from "vitest";
import { bios, longestBioWithin } from "./bios";

describe("bios", () => {
  it("fit their limits and get longer", () => {
    bios.forEach((bio, index) => {
      if (bio.limit !== null) expect(bio.text.length).toBeLessThanOrEqual(bio.limit);
      if (index > 0) expect(bio.text.length).toBeGreaterThan(bios[index - 1].text.length);
    });
  });

  it("picks the longest bio within a custom limit", () => {
    for (const bio of bios) {
      expect(longestBioWithin(bio.text.length)).toBe(bio);
    }
    expect(longestBioWithin(bios[1].text.length - 1)).toBe(bios[0]);
    expect(longestBioWithin(100_000)).toBe(bios.at(-1));
    expect(longestBioWithin(bios[0].text.length - 1)).toBeNull();
  });
});
