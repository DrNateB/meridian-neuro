"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/initiatives", label: "Initiatives" },
  { href: "/dispatches", label: "Dispatches" },
  { href: "/contact", label: "Contact" },
  { href: "/donate", label: "Donate" },
];

export default function Footer() {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-6 py-12 md:px-12">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Column 1 — Logo + tagline */}
          <div>
            {logoError ? (
              <span className="text-xl font-bold tracking-tight">
                MERIDIAN NEURO
              </span>
            ) : (
              <span className="inline-block rounded-lg bg-white px-3 py-1.5">
                <Image
                  src="/logo.png"
                  alt="Meridian Neuro"
                  width={884}
                  height={384}
                  style={{ height: "44px", width: "auto" }}
                  onError={() => setLogoError(true)}
                />
              </span>
            )}
            <p className="mt-3 text-sm font-medium text-white/90">
              Anchored in evidence. Global in reach.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-white/70">
              The Meridian Foundation for Neurotherapy advances neurotherapy
              through rigorous research, practitioner training, and expanded
              access to evidence-based care for underserved communities
              worldwide.
            </p>
          </div>

          {/* Column 2 — Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/80">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Contact */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/80">
              Contact
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm text-white/70">
              <li>
                <a
                  href="mailto:info@meridianneuro.org"
                  className="transition-colors hover:text-white"
                >
                  info@meridianneuro.org
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-5 md:px-12">
          <p className="text-center text-xs text-white/70">
            &copy; {new Date().getFullYear()} Meridian Neuro Foundation
          </p>
          <p className="mt-1 text-center text-xs text-white/70">
            Meridian Foundation for Neurotherapy, operating as Meridian Neuro
            Foundation &middot; 501(c)(3) Nonprofit &middot; EIN: 41-2819471
          </p>
        </div>
      </div>
    </footer>
  );
}
