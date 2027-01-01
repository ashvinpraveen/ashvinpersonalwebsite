import Image from "next/image";
import { galleryPhotos } from "@/lib/brand-photos";
import { heading, linkPrimary } from "@/lib/styles";

const PhotoGallery = () => (
  <section className="mt-16" aria-labelledby="gallery-heading">
    <h2 id="gallery-heading" className={`text-xl font-semibold md:text-2xl ${heading}`}>
      Gallery
    </h2>
    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
      More photos of Ashvin Praveen to download and use in posts, event pages and articles.
    </p>
    <ul className="mt-4 grid list-none grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-3">
      {galleryPhotos.map((photo) => (
        <li key={photo.src}>
          <figure>
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              unoptimized
              className="h-auto w-full rounded-2xl"
            />
            <figcaption className="mt-2 flex flex-col items-start gap-1">
              <span className="text-xs leading-snug text-muted-foreground">{photo.label}</span>
              <a
                href={photo.downloadHref}
                download={photo.downloadName}
                aria-label={`Download photo: ${photo.label}`}
                className={`font-mono text-xs underline ${linkPrimary}`}
              >
                Download
              </a>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  </section>
);

export default PhotoGallery;
