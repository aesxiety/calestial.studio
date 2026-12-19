"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { InvitationData } from "@/types/invitation";
import { SectionHeading } from "@/components/ui/SectionHeading";

type GalleryProps = {
  data: InvitationData["gallery"];
};

export function Gallery({ data }: GalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const previousOverflow = document.body.style.overflow;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") {
        setActiveIndex((current) =>
          current === null ? 0 : (current + 1) % data.images.length,
        );
      }
      if (event.key === "ArrowLeft") {
        setActiveIndex((current) =>
          current === null
            ? 0
            : (current - 1 + data.images.length) % data.images.length,
        );
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, data.images.length]);

  if (!data.enabled) return null;

  return (
    <section className="gallery-section" aria-labelledby="gallery-heading">
      <SectionHeading id="gallery-heading" title={data.title} />
      <div className="gallery-grid">
        {data.images.map((image, index) => (
          <figure className={`gallery-item gallery-item-${(index % 4) + 1}`} key={image.src}>
            <button
              type="button"
              className="gallery-button"
              aria-label={`Buka ${image.alt}`}
              onClick={() => setActiveIndex(index)}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 640px) 50vw, 25vw"
              />
            </button>
            {image.credit ? <figcaption>{image.credit}</figcaption> : null}
          </figure>
        ))}
      </div>
      {activeIndex !== null ? (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Galeri foto">
          <button
            type="button"
            className="lightbox-close"
            aria-label="Tutup galeri"
            onClick={() => setActiveIndex(null)}
          >
            ×
          </button>
          <button
            type="button"
            className="lightbox-nav lightbox-prev"
            aria-label="Foto sebelumnya"
            onClick={() =>
              setActiveIndex(
                (activeIndex - 1 + data.images.length) % data.images.length,
              )
            }
          >
            ←
          </button>
          <div className="lightbox-stage">
            <Image
              src={data.images[activeIndex].src}
              alt={data.images[activeIndex].alt}
              fill
              sizes="100vw"
              priority
            />
          </div>
          <button
            type="button"
            className="lightbox-nav lightbox-next"
            aria-label="Foto berikutnya"
            onClick={() =>
              setActiveIndex((activeIndex + 1) % data.images.length)
            }
          >
            →
          </button>
          <p className="lightbox-counter">
            {activeIndex + 1} / {data.images.length}
          </p>
        </div>
      ) : null}
    </section>
  );
}
