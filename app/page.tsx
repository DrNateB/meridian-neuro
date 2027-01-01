import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FlaskConical, Globe, HeartHandshake } from "lucide-react";
import KenyaFacts from "@/components/sections/KenyaFacts";
import { DONATE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Meridian Foundation for Neurotherapy | Anchored in evidence. Global in reach.",
  description:
    "The Meridian Foundation for Neurotherapy advances neurotherapy through rigorous research, practitioner training, and expanded access to evidence-based care for underserved communities worldwide.",
};

const PILLARS = [
  {
    icon: FlaskConical,
    title: "Advancing the Science",
    body: "We support rigorous research in neurotherapy — developing the normative databases, clinical protocols, and technical standards that give the field the scientific foundation it needs to mature.",
  },
  {
    icon: Globe,
    title: "Empowering Practitioners & Communities",
    body: "We sponsor outreach training for clinicians and support neurotherapy services for communities in need — bringing evidence-based care to people and places that need it most.",
  },
  {
    icon: HeartHandshake,
    title: "Championing Neurotherapy",
    body: "We work to raise awareness of neurotherapy among healthcare practitioners and the general public — because the field's impact depends on people knowing what it can do.",
  },
];

function HeroSection() {
  return (
    <section className="bg-navy">
      <div className="mx-auto grid max-w-[100rem] lg:min-h-[640px] lg:grid-cols-[1.1fr_1fr]">
        <div className="flex flex-col justify-center px-6 py-16 md:px-12 md:py-20 xl:pl-24">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-teal-light">
            501(c)(3) Nonprofit Organization
          </p>
          <h1 className="text-4xl font-extrabold leading-tight text-white md:text-5xl lg:text-[2.6rem] xl:text-5xl 2xl:text-6xl">
            Anchored in evidence.
            <br />
            Global in reach.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 md:text-xl">
            The Meridian Foundation for Neurotherapy advances neurotherapy
            through rigorous research, practitioner training, and expanded
            access to evidence-based care for underserved communities worldwide.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href={DONATE_URL}
              className="inline-flex min-h-[48px] items-center rounded-full bg-gold px-7 text-base font-semibold text-navy transition-opacity hover:opacity-90"
            >
              Support Our Work
            </Link>
            <Link
              href="/about"
              className="inline-flex min-h-[48px] items-center rounded-full border-2 border-white px-7 text-base font-semibold text-white transition-colors hover:bg-white hover:text-navy"
            >
              Our Mission
            </Link>
          </div>
        </div>
        <div className="relative min-h-[320px] md:min-h-[440px]">
          <Image
            src="/dispatches/ewuaso-visit.jpg"
            alt="Dr. Wawira, Emily, and Dr. Brown in front of the Ewuaso Health Center in Kenya"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}

function PillarsSection() {
  return (
    <section className="bg-white px-6 py-20 md:px-12 md:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-teal">
          What We Do
        </p>
        <h2 className="mb-12 max-w-2xl text-3xl font-bold text-navy md:text-4xl">
          Three purposes. One foundation.
        </h2>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
          {PILLARS.map((pillar) => (
            <div key={pillar.title}>
              <pillar.icon className="mb-4 h-8 w-8 text-teal" aria-hidden="true" />
              <h3 className="mb-3 text-xl font-bold text-navy">
                {pillar.title}
              </h3>
              <p className="text-base leading-relaxed text-slate">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PullQuoteSection() {
  return (
    <section className="bg-cloud px-6 py-20 md:px-12">
      <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-[13rem_1fr] md:gap-12">
        <Image
          src="/drnathan.jpg"
          alt="Dr. Nathan Brown"
          width={471}
          height={473}
          sizes="208px"
          className="h-32 w-32 rounded-2xl object-cover md:h-52 md:w-52"
        />
        <blockquote>
          <p className="text-xl leading-relaxed text-navy md:text-2xl md:leading-relaxed">
            &ldquo;Neurotherapy has demonstrated real clinical value. The
            field&rsquo;s problem isn&rsquo;t the science&nbsp;&mdash; it&rsquo;s
            that the awareness of these tools and the infrastructure to support it
            don&rsquo;t yet exist at scale, and most people in need never reach a
            practitioner. That&rsquo;s what Meridian is here to change.&rdquo;
          </p>
          <cite className="mt-5 block text-sm font-medium not-italic text-slate">
            &mdash;Nathan Brown, PhD, Chair, The Meridian Foundation for
            Neurotherapy
          </cite>
        </blockquote>
      </div>
    </section>
  );
}

function FirstInitiativeCallout() {
  return (
    <section className="bg-cloud px-6 py-24 md:px-12">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Image
          src="/dispatches/zoom-lecture.jpg"
          alt="Dr. Brown teaching at a laptop, with Dr. Wawira seated beside him"
          width={1150}
          height={918}
          sizes="(min-width: 1024px) 540px, calc(100vw - 48px)"
          className="aspect-[4/3] w-full rounded-2xl object-cover"
        />
        <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-teal">
          First Initiative
        </p>
        <h2 className="mb-6 text-3xl font-bold text-navy md:text-4xl">
          Neurotherapy, rooted in Nairobi.
        </h2>
        <p className="text-base leading-relaxed text-slate">
          In May 2026, Meridian made its first international program visit, to
          Nairobi, Kenya, where Dr. Nathan Brown was a visiting scholar at
          United States International University&ndash;Africa. More than 180
          people signed in for the first day of public workshops. That fall,
          five people in Kenya took part in the first clinician training
          cohort, sponsored by Meridian. Both grew from a conviction that the
          power and promise of neurotherapy belongs to the mental health
          community worldwide.
        </p>
        <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:gap-8">
          <Link
            href="/initiatives"
            className="inline-block py-1 text-sm font-semibold text-teal transition-colors hover:text-teal-light"
          >
            Read about our work in Kenya &rarr;
          </Link>
          <Link
            href="/dispatches"
            className="inline-block py-1 text-sm font-semibold text-teal transition-colors hover:text-teal-light"
          >
            Read the dispatches, in order &rarr;
          </Link>
        </div>
        </div>
      </div>
    </section>
  );
}

function CtaBanner() {
  return (
    <section className="bg-teal px-6 py-20 md:px-12">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-bold text-white md:text-4xl">
          Ready to advance neurotherapy?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-white/80">
          Partner with us, support vital research, and help us expand access to
          innovative care.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/contact"
            className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-teal transition-opacity hover:opacity-90"
          >
            Get Involved
          </Link>
          <Link
            href={DONATE_URL}
            className="rounded-full bg-gold px-7 py-3 text-sm font-semibold text-navy transition-opacity hover:opacity-90"
          >
            Donate
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <HeroSection />
      <FirstInitiativeCallout />
      <KenyaFacts heading="What has happened so far" />
      <PillarsSection />
      <PullQuoteSection />
      <CtaBanner />
    </>
  );
}
