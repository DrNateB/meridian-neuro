import type { Metadata } from "next";
import Image from "next/image";
import {
  Target,
  Globe,
  Lightbulb,
  Users,
  ShieldCheck,
} from "lucide-react";
import PhotoHero from "@/components/sections/PhotoHero";

export const metadata: Metadata = {
  title: "About | Meridian Foundation for Neurotherapy",
  description:
    "Learn about our mission, vision, core values, and the board of directors leading the Meridian Foundation for Neurotherapy.",
};

const VALUES = [
  {
    icon: Target,
    title: "Precision",
    body: "Rigorous standards and evidence-based practices that advance the scientific credibility and effectiveness of neurotherapy.",
  },
  {
    icon: Globe,
    title: "Access",
    body: "Quality neurotherapy should reach everyone who needs it, regardless of geography or economic circumstances.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    body: "Advancing the science and practice of neurotherapy through cutting-edge research and creative solutions to implementation challenges.",
  },
  {
    icon: Users,
    title: "Collaboration",
    body: "Working across borders, disciplines, and sectors to achieve outcomes no single entity could accomplish alone.",
  },
  {
    icon: ShieldCheck,
    title: "Integrity",
    body: "Transparency, scientific rigor, and unwavering commitment to our charitable mission.",
  },
];

const BOARD: {
  name: string;
  role: string;
  initial: string;
  photo?: string;
  bio: string[];
  quote?: string;
}[] = [
  {
    name: "Dr. Nathan Brown",
    role: "Chair",
    initial: "N",
    photo: "/drnathan.jpg",
    bio: [
      "Nathan Brown, PhD, is a licensed psychologist and neurotherapist with more than four decades of clinical, academic, and consulting experience. He earned his doctorate from Fuller Graduate School of Psychology in 1985 and has since held faculty and leadership roles at Fuller and Seattle Pacific University, where he served as Dean and Associate Professor. Dr. Brown founded TrueBearing Academy in 2019 to advance the training of clinicians worldwide in the application of neurotherapy.",
      "Dr. Brown founded Meridian Neuro Foundation to address two gaps that he has observed throughout his career: the need for a dynamic standard model in conducting neurotherapy, and the chronic barriers that prevent most people who could benefit from accessing care. Dr. Brown leads the Foundation's efforts to collaborate in building standards of research and practice the field needs while expanding access to underserved communities worldwide.",
    ],
    quote:
      "Neurotherapy has been changing lives for decades. The problem isn't the underlying science — it's that the science hasn't reached the people who need it most. Meridian exists to assist clinicians and coaches who seek to add neurotherapy to the resources they offer their clients.",
  },
  {
    name: "Heather Newton",
    role: "Vice Chair & Treasurer",
    initial: "H",
    photo: "/heather.png",
    bio: [
      "Heather is a well-known neurotherapist practicing in upstate New York working with clients remotely throughout the world. A board-certified neurofeedback provider, she integrates a range of evidence-based modalities spanning brain health coaching, HRV training, and metabolic assessment. She holds a BA in Psychology from the University of Rochester and an MPA from Syracuse University's Maxwell School of Citizenship and Public Affairs.",
      "As Vice Chair and active board member at Meridian Neuro, Heather supports initiatives that broaden access to neurotherapy, including clinician training and services for underserved populations. She is dedicated to advancing the visibility of neurotherapy—engaging both healthcare professionals and the public to foster greater understanding, credibility, and adoption of these approaches in modern care.",
    ],
  },
  {
    name: "Jim Hart",
    role: "Secretary",
    initial: "J",
    bio: [
      "Jim Hart is the founder and CEO of NeuFidelity, a neurotherapy company focused on advanced remote neurofeedback solutions. With more than three decades of experience across engineering, AI-driven diagnostics, and digital mental health, Jim brings rare technical depth to the clinical and operational challenges of scaling brain health care. Hart holds a BS in Engineering Management and an MBA from Southern New Hampshire University.",
      "As a Meridian Neuro Foundation board member, Jim brings a technically-grounded neurotherapist's understanding of how emerging neurotechnology — remote delivery platforms, AI-assisted diagnostics, and low-cost EEG hardware — can extend evidence-based neurotherapy to populations and geographies that traditional clinic-based care cannot reach. Jim is committed to the Foundation's mission of making neurotherapy accessible worldwide, and to ensuring that advances in brain health science translate into real-world tools for underserved communities.",
    ],
    quote:
      "The technology to deliver effective brain health care remotely already exists. The work now is getting it to the people who need it most.",
  },
];

const BADGES = ["501(c)(3) Nonprofit", "EIN: 41-2819471", "Independent Governance"];

function PageHero() {
  return (
    <PhotoHero
      eyebrow="Our Story"
      title="Precision and compassion working together."
      photo={{
        src: "/mission.jpg",
        alt: "Two people sitting together in conversation, hands clasped",
        width: 4608,
        height: 3072,
      }}
    >
      <p className="mt-6 text-lg leading-relaxed text-slate md:text-xl">
        We&rsquo;re strengthening the scientific foundation neurotherapy
        needs&nbsp;&mdash; while ensuring evidence-based care reaches every
        community that needs it.
      </p>
    </PhotoHero>
  );
}

function MissionVision() {
  return (
    <section className="bg-navy px-6 py-16 md:px-12 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <h2 className="mb-4 text-2xl font-bold text-gold">Mission</h2>
          <p className="text-lg leading-relaxed text-white md:text-xl md:leading-relaxed">
            Meridian Foundation for Neurotherapy advances neurotherapy through
            rigorous research, practitioner training, and expanded access to
            evidence-based care for underserved communities worldwide.
          </p>
        </div>
        <div>
          <h2 className="mb-4 text-2xl font-bold text-gold">Vision</h2>
          <p className="text-lg leading-relaxed text-white md:text-xl md:leading-relaxed">
            A world where neurotherapy is accessible, standardized, and
            scientifically validated as a cornerstone of mental health
            treatment.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ─── Why We Exist ─── */
function WhyWeExist() {
  return (
    <section className="bg-cloud px-6 py-24 md:px-12">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-8 text-balance text-3xl font-bold text-navy md:text-4xl">
          Why the Meridian Foundation for Neurotherapy exists.
        </h2>
        <p className="mb-5 text-lg leading-relaxed text-slate">
          Neurotherapy has transformative potential&nbsp;&mdash; we&rsquo;ve seen
          it help people overcome anxiety, ADHD, trauma, and other challenges
          where conventional approaches have often fallen short or left patients
          without satisfying options.
        </p>
        <p className="mb-5 text-lg leading-relaxed text-slate">
          Neurotherapy is at an inflection point. The clinical evidence is
          compelling, and the field&rsquo;s next step is building the shared
          foundation to match it. Standardized protocols, normative databases, and
          technical specifications: these are the tools that established medical
          disciplines rely on, and neurotherapy is building them now. That&rsquo;s
          the work Meridian&rsquo;s research program exists to accelerate.
        </p>
        <p className="mb-5 text-lg leading-relaxed text-slate">
          Effective neurotherapy has concentrated in wealthy urban centers&nbsp;&mdash;
          but the communities carrying the greatest mental health burden are rarely
          there. Extending that reach sustainably and at scale is the second pillar
          of everything Meridian does.
        </p>
        <p className="text-lg leading-relaxed text-slate">
          And beyond research and access, the field itself needs advocates.
          Neurotherapy&rsquo;s impact depends on practitioners knowing how to use
          it and the public knowing it exists. Championing the field is the third
          thing Meridian is here to do.
        </p>
      </div>
    </section>
  );
}

function CoreValues() {
  return (
    <section className="bg-white px-6 py-20 md:px-12 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-teal">
            Core Values
          </p>
          <h2 className="text-balance text-3xl font-bold text-navy md:text-4xl">
            What guides everything we do.
          </h2>
        </div>
        <dl className="space-y-8">
          {VALUES.map((v) => (
            <div key={v.title} className="flex gap-5">
              <v.icon
                className="mt-0.5 h-7 w-7 flex-shrink-0 text-teal"
                aria-hidden="true"
              />
              <div>
                <dt className="text-xl font-bold text-navy">{v.title}</dt>
                <dd className="mt-1 text-base leading-relaxed text-slate">
                  {v.body}
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function BoardSection() {
  return (
    <section className="bg-cloud px-6 py-20 md:px-12 md:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-teal">
          Leadership
        </p>
        <h2 className="mb-14 text-3xl font-bold text-navy md:text-4xl">
          Board of Directors
        </h2>
        <ul className="space-y-16">
          {BOARD.map((person) => (
            <li
              key={person.name}
              className="grid gap-6 md:grid-cols-[13rem_1fr] md:gap-12"
            >
              {person.photo ? (
                <Image
                  src={person.photo}
                  alt={person.name}
                  width={471}
                  height={471}
                  sizes="208px"
                  className="h-40 w-40 rounded-2xl object-cover md:h-52 md:w-52"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="flex h-40 w-40 items-center justify-center rounded-2xl bg-teal text-6xl font-bold text-white md:h-52 md:w-52"
                >
                  {person.initial}
                </div>
              )}
              <div className="max-w-2xl">
                <h3 className="text-2xl font-bold text-navy">{person.name}</h3>
                <p className="mt-1 text-base font-semibold text-teal">
                  {person.role}
                </p>
                {person.quote ? (
                  <blockquote className="mt-5 text-balance text-xl font-semibold leading-relaxed text-navy">
                    &ldquo;{person.quote}&rdquo;
                  </blockquote>
                ) : null}
                <div className="mt-5 space-y-4">
                  {person.bio.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-base leading-relaxed text-slate"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ─── Legal Transparency ─── */
function LegalSection() {
  return (
    <section className="bg-navy px-6 py-16 md:px-12">
      <div className="mx-auto max-w-3xl text-center">
        <h3 className="mb-4 text-2xl font-bold text-white">
          Organizational Transparency
        </h3>
        <p className="mb-8 text-sm leading-relaxed text-white/70">
          The Meridian Foundation for Neurotherapy is the operating name of
          Meridian Foundation for Neurotherapy, an independent 501(c)(3) nonprofit
          organization. We collaborate with educational institutions, training
          organizations, and professional associations to advance our charitable
          mission, but we are not affiliated with any commercial entity.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {BADGES.map((badge) => (
            <span
              key={badge}
              className="rounded-full bg-white/10 px-4 py-1 text-sm text-white"
            >
              {badge}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero />
      <MissionVision />
      <WhyWeExist />
      <CoreValues />
      <BoardSection />
      <LegalSection />
    </>
  );
}
