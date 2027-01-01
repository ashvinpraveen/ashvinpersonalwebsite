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

export type GalleryGroup = {
  title: string;
  photos: readonly BrandPhoto[];
};

export const galleryGroups: readonly GalleryGroup[] = [
  {
    title: "Portraits",
    photos: [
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
        "working-on-laptop",
        "Working on a laptop",
        "Over-the-shoulder view of Ashvin Praveen typing on a laptop.",
      ),
    ],
  },
  {
    title: "AI Model Olympics",
    photos: [
      galleryPhoto(
        "ai-olympics-smiling",
        "Smiling on stage",
        "Ashvin Praveen smiling on stage with the event screen and colourful beanbags blurred behind him.",
      ),
      galleryPhoto(
        "ai-olympics-wide-stage",
        "Full stage",
        "Ashvin Praveen on a round stage in front of an AI Olympics slide of cartoon AI company logos.",
      ),
      galleryPhoto(
        "ai-olympics-pointing",
        "Pointing to the slide",
        "Ashvin Praveen pointing a clicker to the side while speaking on stage.",
      ),
      galleryPhoto(
        "ai-olympics-with-audience",
        "With the audience",
        "Ashvin Praveen walking across the stage and pointing, with a large audience behind him.",
      ),
      galleryPhoto(
        "ai-olympics-side-view",
        "On stage",
        "Ashvin Praveen smiling on stage in a headset microphone, with his image on the screen behind him.",
      ),
      galleryPhoto(
        "ai-olympics-comparing-models",
        "Comparing Claude models",
        "Ashvin Praveen on stage in front of a slide ranking the Claude models Haiku, Sonnet, Opus and Fable.",
      ),
      galleryPhoto(
        "ai-olympics-live-demo",
        "Live demo",
        "Ashvin Praveen typing on a laptop on stage, with AI-generated images on the large screen behind him.",
      ),
      galleryPhoto(
        "ai-olympics-explaining-demo",
        "Explaining the demo",
        "Ashvin Praveen gesturing at a laptop on stage, with an AI Malaysia Takeover 2026 slide on the screen.",
      ),
      galleryPhoto(
        "ai-olympics-behind-the-laptop",
        "Behind the laptop",
        "Ashvin Praveen at a laptop beside the stage, facing an audience on beanbags.",
      ),
      galleryPhoto(
        "ai-olympics-from-the-crowd",
        "From the crowd",
        "Ashvin Praveen speaking on stage, seen from behind an audience sitting on colourful beanbags.",
      ),
      galleryPhoto(
        "ai-olympics-opening-slide",
        "Opening slide",
        "Ashvin Praveen speaking in front of an AI Olympics slide of cartoon AI company logos.",
      ),
      galleryPhoto(
        "ai-olympics-close-up",
        "Talking about OpenAI",
        "Ashvin Praveen smiling on stage beside a large OpenAI logo on the screen.",
      ),
      galleryPhoto(
        "ai-olympics-full-crowd",
        "Full crowd",
        "Ashvin Praveen on stage in front of a large crowd filling the venue.",
      ),
      galleryPhoto(
        "ai-olympics-introduction",
        "Introducing himself",
        "Ashvin Praveen standing on stage with hands apart, wearing a headset microphone and lanyard.",
      ),
      galleryPhoto(
        "ai-olympics-back-of-the-room",
        "From the back of the room",
        "Ashvin Praveen raising a hand on a round stage, seen from behind the seated audience.",
      ),
    ],
  },
  {
    title: "Talks and panels",
    photos: [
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
      galleryPhoto(
        "underdog-with-microphone",
        "Underdog Conference, with a microphone",
        "Ashvin Praveen holding a microphone and gesturing beside a large screen.",
      ),
      galleryPhoto(
        "underdog-walking-on-stage",
        "Underdog Conference, on stage",
        "Ashvin Praveen walking on stage with a microphone in front of his anti AI slop slide.",
      ),
      galleryPhoto(
        "ai-tools-talk",
        "Talk on AI tools",
        "Ashvin Praveen holding a microphone beside a slide of the AI products he uses.",
      ),
      galleryPhoto(
        "ai-talk-grey-t-shirt",
        "AI talk, smiling",
        "Ashvin Praveen smiling with a microphone in a grey T-shirt, in front of a slide about AI tools.",
      ),
      galleryPhoto(
        "growth-strategies-talk",
        "Growth strategies for startups",
        "Ashvin Praveen holding a microphone beside a slide titled Growth strategies for startups.",
      ),
      galleryPhoto(
        "university-of-sheffield-talk",
        "University of Sheffield talk",
        "Ashvin Praveen speaking at a University of Sheffield lectern, with his profile on the screen behind him.",
      ),
      galleryPhoto(
        "panel-speaking",
        "Speaking on a panel",
        "Side view of Ashvin Praveen holding a microphone on a panel, wearing a brown blazer.",
      ),
    ],
  },
  {
    title: "Events and groups",
    photos: [
      galleryPhoto(
        "bfm-radio-cleve-team",
        "BFM 89.9 with the Cleve team",
        "Ashvin Praveen with Cleve co-founders Lizzie Tan and Muhammad Fathy Rashad at the BFM 89.9 radio station.",
      ),
      galleryPhoto(
        "national-ai-readiness-week-panel",
        "National AI Readiness Week panel",
        "Ashvin Praveen and four other people giving a thumbs up on stage at National AI Readiness Week.",
      ),
      galleryPhoto(
        "british-council-alumni-award",
        "British Council Alumni Award",
        "Ashvin Praveen on stage with two people at a British Council Alumni Award presentation.",
      ),
      galleryPhoto(
        "cursor-anthropic-hackathon-group",
        "Cursor x Anthropic Hackathon Malaysia, group",
        "Group photo on stage at the Cursor x Anthropic Hackathon Malaysia.",
      ),
      galleryPhoto(
        "cursor-anthropic-hackathon-audience",
        "Cursor x Anthropic Hackathon Malaysia, audience",
        "Participants filling a lecture theatre at the Cursor x Anthropic Hackathon Malaysia.",
      ),
      galleryPhoto(
        "cursor-hackathon-team",
        "Cursor x Anthropic Hackathon Malaysia, team",
        "Ashvin Praveen with two people wearing event lanyards at the Cursor x Anthropic Hackathon Malaysia.",
      ),
      galleryPhoto(
        "workshop-group",
        "Build with AI workshop",
        "Ashvin Praveen with a large group of participants at a Build with AI workshop.",
      ),
      galleryPhoto(
        "workshop-selfie",
        "Workshop selfie",
        "Ashvin Praveen taking a selfie with a room full of workshop participants.",
      ),
      galleryPhoto(
        "panel-discussion",
        "Panel discussion",
        "Ashvin Praveen seated on stage with three other people during a panel discussion.",
      ),
    ],
  },
];

export const brandPhotos: readonly BrandPhoto[] = [
  ...pressPhotos,
  ...galleryGroups.flatMap((group) => group.photos),
];
