"use client";

import { useState } from "react";
import CopyTextButton from "@/components/CopyTextButton";
import { bios, longestBioWithin } from "@/lib/bios";

const defaultLimit = "300";

const BioPicker = () => {
  // Empty means no limit, which gives the full bio.
  const [limit, setLimit] = useState(defaultLimit);
  const match = limit === "" ? bios[bios.length - 1] : longestBioWithin(Number(limit));
  const bio = match ?? bios[0];

  return (
    <div className="rounded-2xl bg-muted/50 p-5">
      <p id="bio-length-label" className="text-sm text-muted-foreground">
        How many characters do you have room for?
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-2" role="group" aria-labelledby="bio-length-label">
        {bios.map((option) => {
          const value = option.limit === null ? "" : String(option.limit);
          const selected = limit === value;
          return (
            <button
              key={value || "full"}
              type="button"
              aria-pressed={selected}
              onClick={() => setLimit(value)}
              className={`rounded-full px-3 py-1.5 font-mono text-xs transition-colors ${
                selected
                  ? "bg-foreground text-background"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {option.limit === null ? "Full" : option.limit}
            </button>
          );
        })}
        <label className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
          or type a limit
          <input
            type="text"
            inputMode="numeric"
            maxLength={5}
            value={limit}
            placeholder="None"
            onChange={(event) => setLimit(event.target.value.replace(/\D/g, ""))}
            className="w-16 rounded-full border border-foreground/15 bg-background px-3 py-1.5 text-base text-foreground md:text-xs"
          />
        </label>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-xs text-muted-foreground" aria-live="polite">
          {match
            ? `${bio.text.length} characters`
            : `The shortest bio is ${bio.text.length} characters`}
        </p>
        <CopyTextButton key={bio.text} text={bio.text} name="bio" />
      </div>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-foreground/90">
        {bio.text.split("\n\n").map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
};

export default BioPicker;
