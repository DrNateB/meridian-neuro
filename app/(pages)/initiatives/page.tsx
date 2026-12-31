import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FadeInUp from "@/components/sections/FadeInUp";
import PosterLightbox from "@/components/sections/PosterLightbox";
import { DONATE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Global Initiatives | Meridian Neuro Foundation",
  description:
    "The Meridian Foundation for Neurotherapy brings neurotherapy education, training, and research expertise into dialogue with academic and healthcare partners worldwide. Our first initiative: a visiting-scholar week in Nairobi in May 2026, and a first clinician training cohort in Kenya that fall.",
};

function PageHeader() {
  return (
    <section className="bg-cloud px-6 pb-16 pt-32 md:px-12">
      <div className="mx-auto max-w-3xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-teal">
          Global Initiatives
        </p>
        <h1 className="text-4xl font-extrabold leading-tight text-navy md:text-5xl">
          Where the science is already at work.
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-slate md:text-xl">
          The Meridian Foundation for Neurotherapy brings neurotherapy
          education, training, and expertise in research into dialogue with
          academic partners and healthcare practitioners worldwide who have
          deep insight into what neurotherapy may be able to provide to those
          in need in their regions.
        </p>
      </div>
    </section>
  );
}

function KenyaInitiative() {
  return (
    <section className="bg-white px-6 py-24 md:px-12">
      <FadeInUp className="mx-auto max-w-3xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-teal">
          East Africa &middot; Nairobi, Kenya
        </p>
        <h2 className="mb-6 text-3xl font-bold text-navy md:text-4xl">
          A week in Nairobi, and a first clinician training cohort
        </h2>

        <div className="mb-10">
          <Image
            src="/usiu-africa-logo.png"
            alt="United States International University-Africa logo"
            width={320}
            height={120}
            className="h-auto w-56 md:w-64"
            priority
          />
        </div>

        <h3 className="mb-4 text-xl font-bold text-navy md:text-2xl">
          May 2026: the visit
        </h3>
        <div className="space-y-5">
          <p className="text-base leading-relaxed text-slate">
            In May 2026, the Department of Psychology at United States
            International University&ndash;Africa (USIU-Africa) hosted Dr.
            Nathan Brown, Meridian&rsquo;s founding Chair, as a visiting
            scholar. It was Meridian&rsquo;s first international engagement.
            USIU-Africa is one of East Africa&rsquo;s leading private
            universities, with accredited programs in psychology, counseling,
            and behavioral health.
          </p>
          <p className="text-base leading-relaxed text-slate">
            A nationwide transport strike closed the roads as the week began,
            so the public workshops moved to Zoom. More than 180 people signed
            in on the first day, and more on the second. When the roads opened
            later that week, Dr. Brown met with faculty and university
            leadership on campus.
          </p>
          <p className="text-base leading-relaxed text-slate">
            The university&rsquo;s invitation framed the visit as a platform
            from which a deeper global collaboration might emerge, focused on
            research and evidence-based, brain-based mental health care, with
            the eventual aim of expanding neurotherapy training to
            practitioners across Kenya and the wider region.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <figure>
            <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-cloud">
              <Image
                src="/usiu-africa-campus.png"
                alt="USIU-Africa main campus entrance celebrating 50 Years of Academic Excellence, Nairobi, Kenya"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2 text-xs text-slate">
              USIU-Africa main campus, Nairobi.
            </figcaption>
          </figure>
          <figure>
            <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-cloud">
              <Image
                src="/usiu-africa-humanities.png"
                alt="USIU-Africa School of Humanities and Social Sciences building"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2 text-xs text-slate">
              School of Humanities &amp; Social Sciences.
            </figcaption>
          </figure>
        </div>

        <div className="mt-16">
          <h3 className="mb-2 text-xl font-bold text-navy md:text-2xl">
            The public workshops
          </h3>
          <p className="mb-8 text-base leading-relaxed text-slate">
            The Department of Psychology hosted two days of open workshops with
            Dr. Brown on neurotherapy and emerging brain-based approaches to
            mental health. These posters were made before the workshops moved
            online.
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            <figure>
              <PosterLightbox
                src="/usiu-africa-workshop-may18-undergrad.jpg"
                alt="USIU-Africa Department of Psychology workshop poster: Neurotherapy, Emerging Brain-Based Approaches to Mental Health, with Dr. Nathan Brown, Monday May 18, 2026, for undergraduate students"
              />
              <figcaption className="mt-3 text-sm text-slate">
                <span className="font-semibold text-navy">
                  Monday, May 18, 2026
                </span>{" "}
                &middot; For undergraduate students
              </figcaption>
            </figure>
            <figure>
              <PosterLightbox
                src="/usiu-africa-workshop-may19-faculty.jpg"
                alt="USIU-Africa Department of Psychology workshop poster: Neurotherapy, Emerging Brain-Based Approaches to Mental Health, with Dr. Nathan Brown, Tuesday May 19, 2026, for faculty, graduate, and doctoral students"
              />
              <figcaption className="mt-3 text-sm text-slate">
                <span className="font-semibold text-navy">
                  Tuesday, May 19, 2026
                </span>{" "}
                &middot; For faculty, graduate, and doctoral students
              </figcaption>
            </figure>
          </div>
          <p className="mt-6 text-sm text-slate">
            Hosted by Prof. Josephine Arasa and Dr. Stella Nyagwencha,
            Department of Psychology, USIU-Africa.
          </p>
        </div>

        <div className="mt-16">
          <h3 className="mb-4 text-xl font-bold text-navy md:text-2xl">
            Fall 2026: the first clinician training cohort
          </h3>
          <div className="space-y-5">
            <p className="text-base leading-relaxed text-slate">
              In the fall of 2026, five people in Kenya took part in the first
              clinician training cohort: three from USIU-Africa and two from
              the Pumua Meditation Centre in Nairobi. Meridian sponsored the
              cohort, which allowed the training to be offered for free.
            </p>
            <p className="text-base leading-relaxed text-slate">
              It began in October with an orientation. The group worked through
              about twenty hours of video on their own time, alongside group
              mentoring sessions by Zoom with Dr. Brown and his colleague Aya
              Abdelhalim. This was an introductory course, and a step toward a
              larger aim: a sustainable pathway by which clinicians in East
              Africa can become neurotherapists.
            </p>
          </div>
        </div>

        <div className="mt-16">
          <h3 className="mb-4 text-xl font-bold text-navy md:text-2xl">
            What comes next
          </h3>
          <p className="text-base leading-relaxed text-slate">
            Two things come next: preparing for the next cohort, and advanced
            mentoring for anyone in the first cohort who wants to continue. We
            are working out what that mentoring could look like. Our hope is to
            sponsor more cohorts in Africa as funding allows, and to bring the
            model to other regions in need.
          </p>
          <Link
            href={DONATE_URL}
            className="mt-4 inline-block py-2 text-sm font-semibold text-teal transition-colors hover:text-teal-light"
          >
            Support this work &rarr;
          </Link>
        </div>

        <div className="mt-16 rounded-2xl border border-slate/10 border-t-4 border-t-teal bg-cloud p-8">
          <h3 className="mb-2 text-xl font-bold text-navy md:text-2xl">
            Dispatches from Kenya
          </h3>
          <p className="text-base leading-relaxed text-slate">
            Dr. Brown and Dr. Mercy Wawira wrote about the visit, and Dr. Brown
            about the first cohort, in Headstrong, his publication on Substack.
            We have put the posts in order, from the plan to the first cohort.
          </p>
          <Link
            href="/dispatches"
            className="mt-4 inline-block py-2 text-sm font-semibold text-teal transition-colors hover:text-teal-light"
          >
            Read the dispatches, in order &rarr;
          </Link>
          <p className="mt-4 text-sm text-slate">
            For news of the work, follow{" "}
            <a
              href="https://www.linkedin.com/company/meridian-neuro-foundation"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-teal underline-offset-4 transition-colors hover:text-teal-light hover:underline"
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
    <section className="bg-cloud px-6 py-24 md:px-12">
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
      <KenyaInitiative />
      <InitiativesCta />
    </>
  );
}
