import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, FlaskConical, Globe, HeartHandshake } from "lucide-react";
import FadeInUp from "@/components/sections/FadeInUp";
import PhotoHero from "@/components/sections/PhotoHero";
import YearEndLine from "@/components/sections/YearEndLine";
import { STRIPE_DONATION_URL } from "@/lib/constants";
import { LEVELS } from "@/lib/giving";

export const metadata: Metadata = {
  title: "Donate | Meridian Foundation for Neurotherapy",
  description:
    "What your gift to the Meridian Foundation for Neurotherapy supports, what you can expect from us, and how to give.",
};

const SUPPORTS = [
  {
    icon: Globe,
    title: "Training and care",
    body: "We sponsor training for clinicians and support neurotherapy services for communities in need.",
  },
  {
    icon: FlaskConical,
    title: "Research and standards",
    body: "We support rigorous research, and the databases, protocols, and technical standards the field needs to mature.",
  },
  {
    icon: HeartHandshake,
    title: "Awareness",
    body: "We help healthcare practitioners and the public learn what neurotherapy can do.",
  },
];

function GiveButton() {
  return (
    <a
      href={STRIPE_DONATION_URL}
      className="inline-flex items-center justify-center rounded-full bg-gold px-9 py-4 text-lg font-semibold text-navy transition-opacity hover:opacity-90"
    >
      Give now
    </a>
  );
}

function PageHero() {
  return (
    <PhotoHero
      eyebrow="Donate"
      title="Help neurotherapy reach the people who need it most."
      photo={{
        src: "/dispatches/first-device.jpg",
        alt: "Dr. Brown handing a small black case to Dr. Wawira in a garden",
        width: 1087,
        height: 811,
      }}
      caption="Dr. Mercy Wawira accepts a gift from Meridian: the first neurofeedback device that will be used to train neurotherapists in Kenya."
    >
      <p className="mt-6 text-lg leading-relaxed text-slate md:text-xl">
        Every gift advances neurotherapy research and expands access to care.
      </p>
      <YearEndLine />
      <div className="mt-8">
        <GiveButton />
        <p className="mt-4 max-w-md text-sm leading-relaxed text-slate">
          The button opens Stripe, our payment page, where you choose the
          amount. Your gift is made once and does not repeat.
        </p>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-slate">
          Meridian is a 501(c)(3) nonprofit, EIN 41-2819471.
        </p>
      </div>
    </PhotoHero>
  );
}

function KenyaStory() {
  return (
    <section className="bg-white px-6 py-20 md:px-12 md:py-24">
      <FadeInUp className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Image
          src="/dispatches/zoom-lecture.jpg"
          alt="Dr. Brown teaching at a laptop, with Dr. Wawira seated beside him"
          width={1150}
          height={918}
          sizes="(min-width: 1024px) 540px, calc(100vw - 48px)"
          className="aspect-[3/2] w-full rounded-2xl object-cover"
          style={{ objectPosition: "center 40%" }}
        />
        <div>
          <h2 className="text-balance text-3xl font-bold text-navy md:text-4xl">
            Where we have begun: Kenya
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate">
            In the fall of 2026, five people in Kenya took part in the first
            clinician training cohort sponsored by Meridian. Our hope is to
            sponsor more cohorts in Africa as funding allows, and to bring the
            model to other regions in need.
          </p>
          <Link
            href="/dispatches"
            className="mt-6 inline-block py-2 text-base font-semibold text-teal transition-colors hover:text-navy"
          >
            Read the dispatches from Kenya &rarr;
          </Link>
        </div>
      </FadeInUp>
    </section>
  );
}

function WhatYourGiftDoes() {
  return (
    <section className="bg-cloud px-6 py-20 md:px-12">
      <FadeInUp className="mx-auto max-w-6xl">
        <h2 className="mb-10 text-3xl font-bold text-navy md:text-4xl">
          What your gift supports
        </h2>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
          {SUPPORTS.map((item) => (
            <div key={item.title}>
              <item.icon className="mb-4 h-8 w-8 text-teal" aria-hidden="true" />
              <h3 className="mb-2 text-xl font-bold text-navy">{item.title}</h3>
              <p className="text-base leading-relaxed text-slate">{item.body}</p>
            </div>
          ))}
        </div>
      </FadeInUp>
    </section>
  );
}

function WhatYouReceive() {
  return (
    <section className="bg-white px-6 pt-20 md:px-12">
      <FadeInUp className="mx-auto max-w-3xl">
        <h2 className="mb-4 text-3xl font-bold text-navy md:text-4xl">
          What you will receive
        </h2>
        <p className="text-lg leading-relaxed text-slate">
          For a gift of any size, you will receive our thanks and a receipt.
        </p>
        <details className="group mt-6 rounded-2xl border border-slate/20">
          <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 text-base font-semibold text-navy [&::-webkit-details-marker]:hidden">
            For gifts of $1,000 or more
            <ChevronDown
              className="h-5 w-5 flex-shrink-0 text-teal transition-transform group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <dl className="divide-y divide-slate/10 border-t border-slate/10">
            {[...LEVELS].reverse().map((level) => (
              <div
                key={level.name}
                className="grid gap-1 px-6 py-5 md:grid-cols-[13rem_1fr] md:gap-6"
              >
                <dt>
                  <span className="block font-bold text-navy">
                    {level.amount}
                  </span>
                  <span className="block text-sm text-slate">{level.name}</span>
                </dt>
                <dd className="text-base leading-relaxed text-slate">
                  {level.body}
                </dd>
              </div>
            ))}
          </dl>
        </details>
      </FadeInUp>
    </section>
  );
}

function HowToGive() {
  return (
    <section className="bg-white px-6 py-20 md:px-12">
      <FadeInUp className="mx-auto max-w-3xl text-center">
        <h2 className="mb-6 text-3xl font-bold text-navy md:text-4xl">
          Ready to give?
        </h2>
        <GiveButton />
        <p className="mt-8 text-base leading-relaxed text-slate">
          The payment page accepts gifts of up to $10,000. For a larger gift, to
          give another way, or to talk with us first, write to{" "}
          <a
            href="mailto:info@meridianneuro.org?subject=Donations"
            className="font-semibold text-teal underline-offset-4 hover:underline"
          >
            info@meridianneuro.org
          </a>
          .
        </p>
        <p className="mt-6 text-sm leading-relaxed text-slate">
          The Meridian Foundation for Neurotherapy is a 501(c)(3) nonprofit, EIN
          41-2819471. All contributions are tax-deductible to the extent allowed
          by law.
        </p>
      </FadeInUp>
    </section>
  );
}

export default function DonatePage() {
  return (
    <>
      <PageHero />
      <KenyaStory />
      <WhatYourGiftDoes />
      <WhatYouReceive />
      <HowToGive />
    </>
  );
}
