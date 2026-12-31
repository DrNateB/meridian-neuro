import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FadeInUp from "@/components/sections/FadeInUp";
import PhotoHero from "@/components/sections/PhotoHero";
import PosterLightbox from "@/components/sections/PosterLightbox";
import { DONATE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Global Initiatives | Meridian Neuro Foundation",
  description:
    "The Meridian Foundation for Neurotherapy brings neurotherapy education, training, and research expertise into dialogue with academic and healthcare partners worldwide. Our first initiative: a visiting-scholar week in Nairobi in May 2026, and a first clinician training cohort in Kenya that fall.",
};

function PageHeader() {
  return (
    <PhotoHero
      eyebrow="Global Initiatives"
      title="Where the science is already at work."
      photo={{
        src: "/dispatches/zoom-lecture.jpg",
        alt: "Dr. Brown teaching at a laptop, with Dr. Wawira seated beside him",
        width: 1150,
        height: 918,
      }}
      caption="Monday\u2019s lecture, unexpectedly by Zoom, with Dr. Wawira assisting. Nairobi, May 2026."
    >
      <p className="mt-6 text-lg leading-relaxed text-slate md:text-xl">
        The Meridian Foundation for Neurotherapy brings neurotherapy education,
        training, and expertise in research into dialogue with academic partners
        and healthcare practitioners worldwide who have deep insight into what
        neurotherapy may be able to provide to those in need in their regions.
      </p>
    </PhotoHero>
  );
}

const FACTS = [
  { value: "180+", label: "people signed in on the first day of public workshops" },
  { value: "5", label: "people in the first clinician training cohort" },
  { value: "Free", label: "to everyone in the cohort, because Meridian sponsored it" },
];

function KenyaAtAGlance() {
  return (
    <section className="bg-navy px-6 py-14 md:px-12 md:py-16">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-balance text-3xl font-bold text-white md:text-4xl">
          A week in Nairobi, and a first clinician training cohort
        </h2>
        <dl className="mt-10 grid gap-8 md:grid-cols-3 md:gap-12">
          {FACTS.map((fact) => (
            <div key={fact.label} className="flex flex-col">
              <dt className="order-2 mt-1 max-w-xs text-base leading-relaxed text-white/80">
                {fact.label}
              </dt>
              <dd className="text-5xl font-extrabold text-gold">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function TheVisit() {
  return (
    <section className="bg-white px-6 py-20 md:px-12 md:py-24">
      <FadeInUp className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <h2 className="mb-6 text-3xl font-bold text-navy md:text-4xl">
            May 2026: the visit
          </h2>
          <div className="space-y-5 text-base leading-relaxed text-slate md:text-lg md:leading-relaxed">
            <p>
              In May 2026, the Department of Psychology at United States
              International University&ndash;Africa (USIU-Africa) hosted Dr.
              Nathan Brown, Meridian&rsquo;s founding Chair, as a visiting
              scholar. It was Meridian&rsquo;s first international engagement.
              USIU-Africa is one of East Africa&rsquo;s leading private
              universities, with accredited programs in psychology, counseling,
              and behavioral health.
            </p>
            <p>
              A nationwide transport strike closed the roads as the week began,
              so the public workshops moved to Zoom. More than 180 people
              signed in on the first day, and more on the second. When the
              roads opened later that week, Dr. Brown met with faculty and
              university leadership on campus.
            </p>
            <p>
              The university&rsquo;s invitation framed the visit as a platform
              from which a deeper global collaboration might emerge, focused on
              research and evidence-based, brain-based mental health care, with
              the eventual aim of expanding neurotherapy training to
              practitioners across Kenya and the wider region.
            </p>
          </div>
        </div>
        <figure>
          <Image
            src="/dispatches/usiu-steps.jpg"
            alt="A group standing on the steps of a tall building marked School of Humanities & Social Sciences"
            width={1428}
            height={1500}
            sizes="(min-width: 1024px) 540px, calc(100vw - 48px)"
            className="aspect-square w-full rounded-2xl object-cover object-bottom"
          />
          <figcaption className="mt-3 text-sm leading-relaxed text-slate">
            On the steps of the School of Humanities and Social Sciences at
            USIU-Africa.
          </figcaption>
        </figure>
      </FadeInUp>
    </section>
  );
}

const POSTERS = [
  {
    src: "/usiu-africa-workshop-may18-undergrad.jpg",
    alt: "USIU-Africa Department of Psychology workshop poster: Neurotherapy, Emerging Brain-Based Approaches to Mental Health, with Dr. Nathan Brown, Monday May 18, 2026, for undergraduate students",
    date: "Monday, May 18, 2026",
    audience: "For undergraduate students",
  },
  {
    src: "/usiu-africa-workshop-may19-faculty.jpg",
    alt: "USIU-Africa Department of Psychology workshop poster: Neurotherapy, Emerging Brain-Based Approaches to Mental Health, with Dr. Nathan Brown, Tuesday May 19, 2026, for faculty, graduate, and doctoral students",
    date: "Tuesday, May 19, 2026",
    audience: "For faculty, graduate, and doctoral students",
  },
];

function Workshops() {
  return (
    <section className="bg-cloud px-6 py-20 md:px-12">
      <FadeInUp className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <h2 className="mb-4 text-3xl font-bold text-navy">
            The public workshops
          </h2>
          <p className="text-base leading-relaxed text-slate">
            The Department of Psychology hosted two days of open workshops with
            Dr. Brown on neurotherapy and emerging brain-based approaches to
            mental health. These posters were made before the workshops moved
            online.
          </p>
          <p className="mt-4 text-base leading-relaxed text-slate">
            Hosted by Prof. Josephine Arasa and Dr. Stella Nyagwencha,
            Department of Psychology, USIU-Africa.
          </p>
          <Image
            src="/usiu-africa-logo.png"
            alt="United States International University-Africa logo"
            width={320}
            height={120}
            className="mt-6 h-auto w-40"
          />
        </div>
        <div className="grid grid-cols-2 gap-4 md:gap-6">
          {POSTERS.map((poster) => (
            <figure key={poster.src}>
              <PosterLightbox
                src={poster.src}
                alt={poster.alt}
                thumbSizes="(min-width: 1024px) 320px, 50vw"
              />
              <figcaption className="mt-3 text-sm leading-relaxed text-slate">
                <span className="block font-semibold text-navy">
                  {poster.date}
                </span>
                {poster.audience}
              </figcaption>
            </figure>
          ))}
        </div>
      </FadeInUp>
    </section>
  );
}

function CohortAndNext() {
  return (
    <section className="bg-white px-6 py-20 md:px-12 md:py-24">
      <FadeInUp className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="mb-6 text-balance text-3xl font-bold text-navy">
            Fall 2026: the first clinician training cohort
          </h2>
          <div className="space-y-5 text-base leading-relaxed text-slate md:text-lg md:leading-relaxed">
            <p>
              In the fall of 2026, five people in Kenya took part in the first
              clinician training cohort: three from USIU-Africa and two from
              the Pumua Meditation Centre in Nairobi. Meridian sponsored the
              cohort, which allowed the training to be offered for free.
            </p>
            <p>
              It began in October with an orientation. The group worked through
              about twenty hours of video on their own time, alongside group
              mentoring sessions by Zoom with Dr. Brown and his colleague Aya
              Abdelhalim. This was an introductory course, and a step toward a
              larger aim: a sustainable pathway by which clinicians in East
              Africa can become neurotherapists.
            </p>
          </div>
        </div>
        <div>
          <h2 className="mb-6 text-balance text-3xl font-bold text-navy">
            What comes next
          </h2>
          <p className="text-base leading-relaxed text-slate md:text-lg md:leading-relaxed">
            Two things come next: preparing for the next cohort, and advanced
            mentoring for anyone in the first cohort who wants to continue. We
            are working out what that mentoring could look like. Our hope is to
            sponsor more cohorts in Africa as funding allows, and to bring the
            model to other regions in need.
          </p>
          <Link
            href={DONATE_URL}
            className="mt-8 inline-flex min-h-[48px] items-center rounded-full bg-gold px-8 text-base font-semibold text-navy transition-opacity hover:opacity-90"
          >
            Support this work
          </Link>
        </div>
      </FadeInUp>
    </section>
  );
}

function DispatchesInvite() {
  return (
    <section className="bg-cloud px-6 py-20 md:px-12">
      <FadeInUp className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Image
          src="/dispatches/ewuaso-visit.jpg"
          alt="Three people standing in front of the Ewuaso Health Center"
          width={1800}
          height={1417}
          sizes="(min-width: 1024px) 540px, calc(100vw - 48px)"
          className="aspect-[3/2] w-full rounded-2xl object-cover"
          style={{ objectPosition: "center 70%" }}
        />
        <div>
          <h2 className="mb-4 text-3xl font-bold text-navy md:text-4xl">
            Dispatches from Kenya
          </h2>
          <p className="text-base leading-relaxed text-slate md:text-lg md:leading-relaxed">
            Dr. Brown and Dr. Mercy Wawira wrote about the visit, and Dr. Brown
            about the first cohort, in Headstrong, his publication on Substack.
            We have put the posts in order, from the plan to the first cohort.
          </p>
          <Link
            href="/dispatches"
            className="mt-6 inline-flex min-h-[48px] items-center rounded-full bg-teal px-7 text-base font-semibold text-white transition-opacity hover:opacity-90"
          >
            Read the dispatches, in order
          </Link>
          <p className="mt-6 text-sm text-slate">
            For news of the work, follow{" "}
            <a
              href="https://www.linkedin.com/company/meridian-neuro-foundation"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-teal underline underline-offset-4"
            >
              Meridian Neuro on LinkedIn
            </a>
            .
          </p>
        </div>
      </FadeInUp>
    </section>
  );
}

function InitiativesCta() {
  return (
    <section className="bg-white px-6 py-24 md:px-12">
      <FadeInUp className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-bold text-navy md:text-4xl">
          Interested in partnership or research collaboration?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate">
          We&rsquo;re building a network of academic and clinical partners
          worldwide. If your institution is working at the intersection of
          neuroscience and underserved mental health&nbsp;&mdash; we want to
          hear from you.
        </p>
        <Link
          href="/contact"
          className="mt-8 inline-block text-sm font-semibold text-teal transition-colors hover:text-teal-light"
        >
          Get in touch &rarr;
        </Link>
      </FadeInUp>
    </section>
  );
}

export default function InitiativesPage() {
  return (
    <>
      <PageHeader />
      <KenyaAtAGlance />
      <TheVisit />
      <Workshops />
      <CohortAndNext />
      <DispatchesInvite />
      <InitiativesCta />
    </>
  );
}
