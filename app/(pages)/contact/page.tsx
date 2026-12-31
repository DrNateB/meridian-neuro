import type { Metadata } from "next";
import { FlaskConical, Users, HeartHandshake, Mail } from "lucide-react";
import Link from "next/link";
import { DONATE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact | Meridian Foundation for Neurotherapy",
  description:
    "Whether you're a researcher, clinician, community organization, or potential supporter — we want to hear from you.",
};

const EMAIL = "info@meridianneuro.org";

const mailto = (subject: string) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

const PATHWAYS = [
  {
    icon: FlaskConical,
    title: "Research Collaboration",
    body: "We seek research partners committed to rigorous methodology, multi-site collaboration, and open dissemination. If your work touches normative database development, clinical protocol research, or neurotherapy outcomes — let's talk.",
    subject: "Research Collaboration",
  },
  {
    icon: Users,
    title: "Practitioner Training & Community Programs",
    body: "If you serve underserved populations and want to bring neurotherapy to your community, or if you're a clinician interested in training and outreach programs, we want to partner with you.",
    subject: "Practitioner Training",
  },
  {
    icon: HeartHandshake,
    title: "Donations & Support",
    body: "Every gift advances neurotherapy research and expands access to care. The Meridian Foundation for Neurotherapy is a 501(c)(3) nonprofit — all contributions are tax-deductible to the extent allowed by law.",
    subject: "Donations",
  },
  {
    icon: Mail,
    title: "General Inquiries",
    body: "For press, speaking requests, partnership discussions, or anything else — reach us directly.",
    subject: "General Inquiry",
  },
];

function ContactHeader() {
  return (
    <section className="bg-cloud px-6 pb-16 pt-12 md:px-12 md:pb-20 md:pt-16">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-teal">
            Get In Touch
          </p>
          <h1 className="text-balance text-4xl font-extrabold leading-tight text-navy md:text-5xl">
            Let&rsquo;s advance neurotherapy together.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-slate md:text-xl">
            Whether you&rsquo;re a researcher, clinician, community
            organization, or potential supporter&nbsp;&mdash; we want to hear
            from you.
          </p>
        </div>
        <address className="rounded-2xl bg-navy p-8 not-italic text-white md:p-10">
          <p className="text-base text-white/80">Email</p>
          <a
            href={`mailto:${EMAIL}`}
            className="mt-1 inline-block py-1 text-lg font-bold underline decoration-gold decoration-2 underline-offset-4 sm:text-xl"
          >
            {EMAIL}
          </a>
          <p className="mt-6 text-base text-white/80">Mailing address</p>
          <p className="mt-1 text-lg leading-relaxed">
            2910 East Madison Street
            <br />
            Suite 209
            <br />
            Seattle, WA 98112
          </p>
        </address>
      </div>
    </section>
  );
}

function ContactPathways() {
  return (
    <section className="bg-white px-6 py-20 md:px-12 md:py-24">
      <ul className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:gap-x-16">
        {PATHWAYS.map((pathway) => (
          <li key={pathway.title} className="flex gap-5">
            <pathway.icon
              className="mt-0.5 h-7 w-7 flex-shrink-0 text-teal"
              aria-hidden="true"
            />
            <div>
              <h2 className="text-xl font-bold text-navy">{pathway.title}</h2>
              <p className="mt-2 text-base leading-relaxed text-slate">
                {pathway.body}
              </p>
              <p className="mt-3 flex flex-wrap gap-x-6">
                {pathway.subject === "Donations" ? (
                  <Link
                    href={DONATE_URL}
                    className="inline-block py-2 text-base font-semibold text-teal transition-colors hover:text-navy"
                  >
                    Donate &rarr;
                  </Link>
                ) : null}
                <a
                  href={mailto(pathway.subject)}
                  aria-label={`Email us: ${pathway.title}`}
                  className="inline-block py-2 text-base font-semibold text-teal transition-colors hover:text-navy"
                >
                  Email us &rarr;
                </a>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function ContactPage() {
  return (
    <>
      <ContactHeader />
      <ContactPathways />
    </>
  );
}
