import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FadeInUp from "@/components/sections/FadeInUp";
import { DONATE_URL } from "@/lib/constants";
import {
  DISPATCH_PARTS,
  HEADSTRONG_URL,
  dispatchUrl,
  formatDispatchDate,
  type Dispatch,
  type DispatchImage,
} from "@/lib/dispatches";

export const metadata: Metadata = {
  title: "Dispatches from Kenya, in Order | Meridian Neuro Foundation",
  description:
    "The story of Meridian's first project, bringing neurotherapy training to Kenya, told in order from the plan to the first training cohort.",
};

function PageHeader() {
  return (
    <section className="bg-cloud px-6 pb-16 pt-32 md:px-12">
      <div className="mx-auto max-w-3xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-teal">
          Our work in Kenya
        </p>
        <h1 className="text-4xl font-extrabold leading-tight text-navy md:text-5xl">
          Dispatches from Kenya, in order
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-slate md:text-xl">
          The story of Meridian&rsquo;s first project, from the plan to the
          first training cohort. Start at the top and read down.
        </p>
        <p className="mt-4 text-base leading-relaxed text-slate">
          Each link opens the full post in{" "}
          <a
            href={HEADSTRONG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-teal underline-offset-4 transition-colors hover:text-teal-light hover:underline"
          >
            Headstrong
          </a>
          , Dr. Nathan Brown&rsquo;s publication on Substack. The posts are free
          to read.
        </p>
      </div>
    </section>
  );
}

// Upright pictures are held to this height so they don't fill the screen.
const MAX_PICTURE_HEIGHT = 560;

function Picture({ image }: { image: DispatchImage }) {
  const maxWidth = Math.min(
    768,
    Math.round((MAX_PICTURE_HEIGHT * image.width) / image.height),
  );
  return (
    <figure style={{ maxWidth }}>
      <Image
        src={`/dispatches/${image.file}`}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={`(min-width: 816px) ${maxWidth}px, calc(100vw - 48px)`}
        className="h-auto w-full rounded-xl"
      />
      {image.caption ? (
        <figcaption className="mt-3 text-sm leading-relaxed text-slate">
          {image.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

function DispatchItem({ post }: { post: Dispatch }) {
  return (
    <li className="py-12">
      {post.image ? (
        <div className="mb-6">
          <Picture image={post.image} />
        </div>
      ) : null}
      <p className="text-sm text-slate">
        {post.label ? (
          <span className="font-semibold text-teal">
            {post.label} &middot;{" "}
          </span>
        ) : null}
        <time dateTime={post.date}>{formatDispatchDate(post.date)}</time>{" "}
        &middot; By {post.author}
      </p>
      <h3 className="mt-2 text-xl font-bold leading-snug text-navy">
        <a
          href={dispatchUrl(post.slug)}
          target="_blank"
          rel="noopener noreferrer"
          className="underline-offset-4 transition-colors hover:text-teal hover:underline"
        >
          {post.title}
        </a>
      </h3>
      <p className="mt-3 text-base leading-relaxed text-slate">
        {post.summary}
      </p>
      <a
        href={dispatchUrl(post.slug)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Read the full post: ${post.title}`}
        className="mt-2 inline-block py-2 text-sm font-semibold text-teal transition-colors hover:text-teal-light"
      >
        Read the full post &rarr;
      </a>
      {[post.detail, ...(post.cards ?? [])].map((image) =>
        image ? (
          <div key={image.file} className="mt-6">
            <Picture image={image} />
          </div>
        ) : null,
      )}
    </li>
  );
}

function ReadingOrder() {
  return (
    <section className="bg-white px-6 py-20 md:px-12">
      <div className="mx-auto max-w-3xl space-y-16">
        {DISPATCH_PARTS.map((part) => (
          <div key={part.heading}>
            <h2 className="border-b-4 border-teal pb-3 text-2xl font-bold text-navy md:text-3xl">
              {part.heading}
            </h2>
            <ol className="divide-y divide-slate/10">
              {part.posts.map((post) => (
                <DispatchItem key={post.slug} post={post} />
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}

function DispatchesCta() {
  return (
    <section className="bg-cloud px-6 py-20 md:px-12">
      <FadeInUp className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-bold text-navy md:text-4xl">
          Help the next cohort begin
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate">
          Our hope is to sponsor more cohorts in Africa as funding allows, and
          to bring the model to other regions in need.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href={DONATE_URL}
            className="rounded-full bg-gold px-7 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Donate
          </Link>
          <Link
            href="/initiatives"
            className="px-4 py-3 text-sm font-semibold text-teal transition-colors hover:text-teal-light"
          >
            More about our work in Kenya &rarr;
          </Link>
        </div>
      </FadeInUp>
    </section>
  );
}

export default function DispatchesPage() {
  return (
    <>
      <PageHeader />
      <ReadingOrder />
      <DispatchesCta />
    </>
  );
}
