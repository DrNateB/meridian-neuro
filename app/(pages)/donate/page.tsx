import type { Metadata } from "next";
import Link from "next/link";
import { FlaskConical, Globe, HeartHandshake } from "lucide-react";
import FadeInUp from "@/components/sections/FadeInUp";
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
      className="inline-flex items-center justify-center rounded-full bg-gold px-8 py-4 text-base font-semibold text-white transition-opacity hover:opacity-90"
    >
      Continue to give
    </a>
  );
}

function PageHero() {
  return (
    <section className="bg-cloud px-6 pb-16 pt-32 md:px-12">
      <div className="mx-auto max-w-5xl">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-teal">
          Donate
        </p>
        <h1 className="max-w-3xl text-4xl font-extrabold leading-tight text-navy md:text-5xl">
          Help neurotherapy reach the people who need it most.
        </h1>
        <p className="mt-6 max-w-3xl text-xl leading-relaxed text-slate">
          Every gift advances neurotherapy research and expands access to care.
        </p>
        <div className="mt-8">
          <GiveButton />
          <p className="mt-4 max-w-md text-sm leading-relaxed text-slate">
            The button opens Stripe, our payment page, where you choose the
            amount. Your gift is made once and does not repeat.
          </p>
        </div>
      </div>
    </section>
  );
}

function WhatYourGiftDoes() {
  return (
    <section className="bg-white px-6 py-20 md:px-12">
      <FadeInUp className="mx-auto max-w-5xl">
        <h2 className="mb-10 text-3xl font-bold text-navy md:text-4xl">
          What your gift supports
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {SUPPORTS.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate/10 border-t-4 border-t-teal bg-cloud p-7"
            >
              <item.icon className="mb-4 h-7 w-7 text-teal" />
              <h3 className="mb-2 text-lg font-bold text-navy">{item.title}</h3>
              <p className="text-sm leading-relaxed text-slate">{item.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 border-l-4 border-gold pl-6">
          <h3 className="mb-3 text-xl font-bold text-navy">
            Where we have begun: Kenya
          </h3>
          <p className="max-w-3xl text-base leading-relaxed text-slate">
            In the fall of 2026, five people in Kenya took part in the first
            clinician training cohort sponsored by Meridian. Our hope is to
            sponsor more cohorts in Africa as funding allows, and to bring the
            model to other regions in need.
          </p>
          <Link
            href="/initiatives"
            className="mt-4 inline-block text-sm font-semibold text-teal transition-colors hover:text-teal-light"
          >
            Read about our work in Kenya &rarr;
          </Link>
        </div>
      </FadeInUp>
    </section>
  );
}

function WhatYouReceive() {
  return (
    <section className="bg-cloud px-6 py-20 md:px-12">
      <FadeInUp className="mx-auto max-w-5xl">
        <h2 className="mb-4 text-3xl font-bold text-navy md:text-4xl">
          What you will receive
        </h2>
        <p className="mb-8 max-w-2xl text-base leading-relaxed text-slate">
          For a gift of any size, you will receive our thanks and a receipt.
          For gifts of $1,000 or more, you will also receive:
        </p>
        <dl className="divide-y divide-slate/10 rounded-2xl border border-slate/10 bg-white">
          {[...LEVELS].reverse().map((level) => (
            <div
              key={level.name}
              className="grid gap-1 px-6 py-5 md:grid-cols-[15rem_1fr] md:gap-6"
            >
              <dt>
                <span className="block font-bold text-navy">{level.amount}</span>
                <span className="block text-sm text-slate">{level.name}</span>
              </dt>
              <dd className="text-sm leading-relaxed text-slate md:text-base">
                {level.body}
              </dd>
            </div>
          ))}
        </dl>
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
      <WhatYourGiftDoes />
      <WhatYouReceive />
      <HowToGive />
    </>
  );
}
