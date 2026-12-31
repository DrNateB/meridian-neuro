import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FadeInUp from "@/components/sections/FadeInUp";
import PhotoHero from "@/components/sections/PhotoHero";
import QuotePanel from "@/components/sections/QuotePanel";
import { DONATE_URL } from "@/lib/constants";
import { DISPATCH_VISUALS, PATHWAY_QUOTE } from "@/lib/dispatch-design";
import {
  DISPATCH_PARTS,
  HEADSTRONG_URL,
  dispatchUrl,
  formatDispatchDate,
  type Dispatch,
} from "@/lib/dispatches";

export const metadata: Metadata = {
  title: "Dispatches from Kenya, in Order | Meridian Neuro Foundation",
  description:
    "The story of Meridian's first project, bringing neurotherapy training to Kenya, told in order from the plan to the first training cohort.",
};

const ALL_POSTS = DISPATCH_PARTS.flatMap((part) => part.posts);
const FIRST = ALL_POSTS[0];
const LATEST = ALL_POSTS[ALL_POSTS.length - 1];

const partId = (index: number) => `part-${index + 1}`;

function PageHeader() {
  return (
    <PhotoHero
      eyebrow="Our work in Kenya"
      title="Dispatches from Kenya, in order"
      photo={{
        src: "/dispatches/pumua-centre.jpg",
        alt: "Three people in conversation around a glass table",
        width: 1800,
        height: 1398,
      }}
      caption="Br. Fabiano, Dr. Mercy Wawira, and Dr. Nathan Brown at the Pumua Centre in Nairobi."
    >
      <p className="mt-6 text-lg leading-relaxed text-slate md:text-xl">
        The story of Meridian&rsquo;s first project, from the plan to the first
        training cohort.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href={dispatchUrl(FIRST.slug)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] items-center rounded-full bg-teal px-7 text-base font-semibold text-white transition-opacity hover:opacity-90"
        >
          Start at the beginning
        </a>
        <a
          href={dispatchUrl(LATEST.slug)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] items-center rounded-full border-2 border-teal px-7 text-base font-semibold text-teal transition-colors hover:bg-teal hover:text-white"
        >
          Read the latest
        </a>
      </div>
      <p className="mt-6 max-w-lg text-sm leading-relaxed text-slate">
        Each post opens in{" "}
        <a
          href={HEADSTRONG_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-teal underline underline-offset-4"
        >
          Headstrong
        </a>
        , Dr. Nathan Brown&rsquo;s publication on Substack. The posts are free
        to read.
      </p>
    </PhotoHero>
  );
}

function PartsNav() {
  return (
    <nav
      aria-label="Parts of the story"
      className="border-b border-slate/15 bg-white px-6 py-8 md:px-12"
    >
      <ol className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-4">
        {DISPATCH_PARTS.map((part, i) => (
          <li key={part.heading}>
            <a href={`#${partId(i)}`} className="group block py-1">
              <span className="block text-base font-bold leading-snug text-navy group-hover:text-teal">
                {part.heading}
              </span>
              <span className="mt-1 block text-sm text-slate">
                {part.posts.length === 1
                  ? "1 post"
                  : `${part.posts.length} posts`}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function Visual({ slug }: { slug: string }) {
  const visual = DISPATCH_VISUALS[slug];
  if (!visual) return null;
  if (visual.kind === "quote") return <QuotePanel quote={visual.quote} />;
  return (
    <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-cloud">
      <Image
        src={`/dispatches/${visual.image.file}`}
        alt={visual.image.alt}
        fill
        sizes="(min-width: 1152px) 460px, (min-width: 768px) 42vw, calc(100vw - 48px)"
        style={{ objectPosition: visual.position ?? "center" }}
        className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none"
      />
    </div>
  );
}

function DispatchItem({ post }: { post: Dispatch }) {
  return (
    <li className="group relative grid items-center gap-6 md:grid-cols-[5fr_7fr] md:gap-12">
      <Visual slug={post.slug} />
      <div>
        <p className="text-sm text-slate">
          {post.label ? (
            <span className="font-semibold text-teal">
              {post.label} &middot;{" "}
            </span>
          ) : null}
          <time dateTime={post.date}>{formatDispatchDate(post.date)}</time>
          {post.slug === LATEST.slug ? (
            <span className="ml-3 rounded-full bg-gold/20 px-2.5 py-1 text-xs font-semibold text-navy">
              Latest
            </span>
          ) : null}
        </p>
        <h3 className="mt-2 text-balance text-2xl font-bold leading-snug text-navy">
          {/* The link covers the whole row, picture included. */}
          <a
            href={dispatchUrl(post.slug)}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors after:absolute after:inset-0 after:content-[''] group-hover:text-teal"
          >
            {post.title}
          </a>
        </h3>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-slate">
          {post.summary}
        </p>
        <p className="mt-3 text-sm font-semibold text-teal">
          By {post.author}{" "}
          <span aria-hidden="true">&rarr;</span>
        </p>
      </div>
    </li>
  );
}

function ReadingOrder() {
  return (
    <div className="bg-white px-6 md:px-12">
      <div className="mx-auto max-w-6xl py-16 md:py-24">
        {DISPATCH_PARTS.map((part, i) => (
          <section
            key={part.heading}
            id={partId(i)}
            aria-labelledby={`${partId(i)}-title`}
            className="mb-20 scroll-mt-28 last:mb-0 md:mb-28"
          >
            <h2
              id={`${partId(i)}-title`}
              className="mb-10 text-3xl font-bold text-navy md:mb-12 md:text-4xl"
            >
              {part.heading}
            </h2>
            <ol className="space-y-14 md:space-y-16">
              {part.posts.map((post) => (
                <DispatchItem key={post.slug} post={post} />
              ))}
            </ol>
            {i === 0 ? (
              <div className="mt-16 md:mt-24">
                <QuotePanel quote={PATHWAY_QUOTE} wide />
              </div>
            ) : null}
          </section>
        ))}
      </div>
    </div>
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
            className="inline-flex min-h-[48px] items-center rounded-full bg-gold px-8 text-base font-semibold text-navy transition-opacity hover:opacity-90"
          >
            Donate
          </Link>
          <Link
            href="/initiatives"
            className="px-4 py-3 text-sm font-semibold text-teal transition-colors hover:text-navy"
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
      <PartsNav />
      <ReadingOrder />
      <DispatchesCta />
    </>
  );
}
