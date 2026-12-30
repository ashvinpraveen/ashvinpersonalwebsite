import Image from "next/image";
import SectionBlock from "@/components/SectionBlock";

const photos = [
  {
    src: "/photos/ai-olympics-audience.webp",
    alt: "Ashvin on stage in front of a large seated audience.",
    caption: "AI Model Olympics, 2026",
  },
  {
    src: "/photos/underdog-keynote.webp",
    alt: "Ashvin speaking into a microphone and pointing up, with his anti AI slop slide behind him.",
    caption: "Anti AI slop keynote, Underdog Conference",
  },
  {
    src: "/photos/naic-2025.webp",
    alt: "A full auditorium of students and organisers at the National AI Competition.",
    caption: "National AI Competition, 2025",
  },
  {
    src: "/photos/ai-olympics-stage.webp",
    alt: "Ashvin raising a hand on stage in front of an AI Olympics slide of cartoon AI company logos.",
    caption: "Putting 25 AI models to the test",
  },
  {
    src: "/photos/ai-tools-talk.webp",
    alt: "Ashvin holding a microphone beside a slide of the AI products he uses.",
    caption: "The AI tools in my workflow",
  },
  {
    src: "/photos/workshop-selfie.webp",
    alt: "Ashvin taking a selfie with a room full of workshop participants.",
    caption: "Workshop selfie",
  },
] as const;

const TeachingSection = () => (
  <SectionBlock id="teaching" label="Teaching and speaking">
    <ul className="grid list-none grid-cols-2 gap-x-3 gap-y-5 md:grid-cols-3">
      {photos.map((photo) => (
        <li key={photo.src}>
          <figure>
            <Image
              src={photo.src}
              alt={photo.alt}
              width={1200}
              height={800}
              sizes="(min-width: 768px) 16rem, 50vw"
              className="aspect-[3/2] w-full rounded-2xl object-cover"
            />
            <figcaption className="mt-2 text-xs leading-snug text-muted-foreground">
              {photo.caption}
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  </SectionBlock>
);

export default TeachingSection;
