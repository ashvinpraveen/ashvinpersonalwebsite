// Search engines index the image URL in the page's HTML, so these photos are served from
// their own descriptive file names instead of through the Next.js image optimizer.
// The Brand page, its structured data and the sitemap all read from these lists.

export type BrandPhoto = {
  src: string;
  downloadHref: string;
  downloadName: string;
  label: string;
  alt: string;
  width: number;
  height: number;
};

export const pressPhotos: readonly BrandPhoto[] = [
  {
    src: "/brand/ashvin-praveen-headshot.webp",
    downloadHref: "/brand/ashvin-praveen-headshot.jpg",
    downloadName: "ashvin-praveen-headshot.jpg",
    label: "Headshot, no glasses",
    alt: "Ashvin Praveen smiling in a head-and-shoulders portrait, wearing a black button-up shirt, with a green plant behind him.",
    width: 1200,
    height: 800,
  },
  {
    src: "/brand/ashvin-praveen-seated.webp",
    downloadHref: "/brand/ashvin-praveen-seated.jpg",
    downloadName: "ashvin-praveen-seated.jpg",
    label: "Seated portrait, with glasses",
    alt: "Ashvin Praveen smiling in a bright room, seated and leaning forward with hands clasped, wearing glasses and a black button-up shirt.",
    width: 1200,
    height: 800,
  },
  {
    src: "/brand/ashvin-praveen-speaking-ai-olympics.webp",
    downloadHref: "/brand/ashvin-praveen-speaking-ai-olympics.jpg",
    downloadName: "ashvin-praveen-speaking-ai-olympics.jpg",
    label: "Speaking, AI Model Olympics",
    alt: "Ashvin Praveen gesturing with both hands while speaking on stage, wearing glasses, a black shirt and an event lanyard.",
    width: 1200,
    height: 800,
  },
  {
    src: "/brand/ashvin-praveen-speaking-underdog.webp",
    downloadHref: "/brand/ashvin-praveen-speaking-underdog.jpg",
    downloadName: "ashvin-praveen-speaking-underdog.jpg",
    label: "Speaking, Underdog Conference",
    alt: "Ashvin Praveen speaking into a handheld microphone and pointing up, in front of a blue slide.",
    width: 1200,
    height: 800,
  },
];

function galleryPhoto(name: string, label: string, alt: string): BrandPhoto {
  const file = `ashvin-praveen-${name}`;
  return {
    src: `/brand/gallery/${file}.webp`,
    downloadHref: `/brand/gallery/${file}.jpg`,
    downloadName: `${file}.jpg`,
    label,
    alt,
    width: 1200,
    height: 800,
  };
}

export const galleryPhotos: readonly BrandPhoto[] = [
  galleryPhoto(
    "seated-looking-away",
    "Seated, looking away",
    "Ashvin Praveen sitting on a rattan chair with hands clasped, smiling and looking to the side.",
  ),
  galleryPhoto(
    "seated-facing-camera",
    "Seated, facing the camera",
    "Ashvin Praveen sitting on a rattan chair by tall windows, smiling at the camera.",
  ),
  galleryPhoto(
    "portrait-with-glasses",
    "Portrait, with glasses",
    "Ashvin Praveen smiling in glasses and a black button-up shirt, with a green plant behind him.",
  ),
  galleryPhoto(
    "close-up-no-glasses",
    "Close-up, no glasses",
    "Close-up of Ashvin Praveen smiling without glasses, with a green plant behind him.",
  ),
  galleryPhoto(
    "at-desk",
    "At the desk",
    "Ashvin Praveen taking a selfie at a desk with two monitors, a keyboard and plants.",
  ),
  galleryPhoto(
    "ai-tools-talk",
    "Talk on AI tools",
    "Ashvin Praveen holding a microphone beside a slide of the AI products he uses.",
  ),
  galleryPhoto(
    "ai-olympics-wide-stage",
    "AI Model Olympics, full stage",
    "Ashvin Praveen on a round stage in front of an AI Olympics slide of cartoon AI company logos.",
  ),
  galleryPhoto(
    "ai-olympics-side-view",
    "AI Model Olympics, on stage",
    "Ashvin Praveen smiling on stage in a headset microphone, with his image on the screen behind him.",
  ),
  galleryPhoto(
    "ai-olympics-live-demo",
    "AI Model Olympics, live demo",
    "Ashvin Praveen typing on a laptop on stage, with AI-generated images on the large screen behind him.",
  ),
  galleryPhoto(
    "ai-olympics-from-the-crowd",
    "AI Model Olympics, from the crowd",
    "Ashvin Praveen speaking on stage, seen from behind an audience sitting on colourful beanbags.",
  ),
  galleryPhoto(
    "underdog-waving",
    "Underdog Conference, waving",
    "Ashvin Praveen holding a microphone and waving in front of his anti AI slop slide.",
  ),
  galleryPhoto(
    "underdog-explaining",
    "Underdog Conference, presenting",
    "Ashvin Praveen presenting a slide about AI and memory, seen from behind the seated audience.",
  ),
];

export const brandPhotos: readonly BrandPhoto[] = [...pressPhotos, ...galleryPhotos];
