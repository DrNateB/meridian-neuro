import type { ReactNode } from "react";
import Image from "next/image";

type PhotoHeroProps = {
  eyebrow: string;
  title: string;
  photo: { src: string; alt: string; width: number; height: number };
  caption?: string;
  children: ReactNode;
};

/** Page opening with the words on the left and a photograph on the right. */
export default function PhotoHero({
  eyebrow,
  title,
  photo,
  caption,
  children,
}: PhotoHeroProps) {
  return (
    <section className="bg-cloud px-6 pb-16 pt-12 md:px-12 md:pb-20 md:pt-16">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-teal">
            {eyebrow}
          </p>
          <h1 className="text-balance text-4xl font-extrabold leading-tight text-navy md:text-5xl">
            {title}
          </h1>
          {children}
        </div>
        <figure>
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes="(min-width: 1024px) 540px, calc(100vw - 48px)"
            className="aspect-[4/3] w-full rounded-2xl object-cover shadow-lg shadow-navy/10"
            priority
          />
          {caption ? (
            <figcaption className="mt-3 text-sm leading-relaxed text-slate">
              {caption}
            </figcaption>
          ) : null}
        </figure>
      </div>
    </section>
  );
}
