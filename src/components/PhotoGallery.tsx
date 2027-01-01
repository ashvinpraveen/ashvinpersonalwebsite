import Image from "next/image";
import { galleryGroups } from "@/lib/brand-photos";
import { heading, linkPrimary, monoLabel } from "@/lib/styles";

const PhotoGallery = () => (
  <section className="mt-16" aria-labelledby="gallery-heading">
    <h2 id="gallery-heading" className={`text-xl font-semibold md:text-2xl ${heading}`}>
      Gallery
    </h2>
    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
      More photos of Ashvin Praveen to download and use in posts, event pages and articles.
    </p>
    {galleryGroups.map((group) => (
      <div key={group.title} className="mt-8 first-of-type:mt-6">
        <h3 className={monoLabel}>{group.title}</h3>
        <ul className="mt-3 grid list-none grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-3">
          {group.photos.map((photo) => (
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
                    aria-label={`Download photo: ${group.title}, ${photo.label}`}
                    className={`font-mono text-xs underline ${linkPrimary}`}
                  >
                    Download
                  </a>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </section>
);

export default PhotoGallery;
