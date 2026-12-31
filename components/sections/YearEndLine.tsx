"use client";

import { useEffect, useState } from "react";

/** Shows only on December 31, by the clock of whoever is reading. */
export default function YearEndLine() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    const check = () => {
      const now = new Date();
      setYear(
        now.getMonth() === 11 && now.getDate() === 31
          ? now.getFullYear()
          : null,
      );
    };
    check();
    const timer = setInterval(check, 30_000);
    return () => clearInterval(timer);
  }, []);

  if (year === null) return null;
  return (
    <p className="mt-6 inline-block rounded-lg bg-gold/15 px-4 py-2 text-base font-semibold text-navy">
      Today is the last day to make a {year} gift.
    </p>
  );
}
