import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import Brand from "@/screens/Brand";
import { brandPhotos } from "@/lib/brand-photos";
import { absoluteUrl, createMetadata } from "@/lib/seo";

const title = "Ashvin Praveen — Photos, bio & press kit";
const description =
  "Photos of Ashvin Praveen, Co-founder & CEO of Cleve, to download for events and press, plus bios, talks and speaker details.";

export const metadata: Metadata = createMetadata({
  title,
  description,
  path: "/brand",
  image: "/og-brand.png?v=2",
  imageAlt: "Speaker and press kit for Ashvin Praveen.",
});

function imageObject(photo: (typeof brandPhotos)[number]) {
  return {
    "@type": "ImageObject",
    contentUrl: absoluteUrl(photo.src),
    name: `Ashvin Praveen: ${photo.label}`,
    caption: photo.alt,
    width: photo.width,
    height: photo.height,
  };
}

export default function BrandPage() {
  const brandJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    url: absoluteUrl("/brand"),
    description,
    primaryImageOfPage: imageObject(brandPhotos[0]),
    mainEntity: {
      "@type": "Person",
      name: "Ashvin Praveen",
      url: absoluteUrl("/"),
      image: brandPhotos.map(imageObject),
    },
  };

  return (
    <>
      <JsonLd id="brand-json-ld" data={brandJsonLd} />
      <Brand />
    </>
  );
}
