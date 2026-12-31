const FACTS = [
  { value: "180+", label: "people signed in on the first day of public workshops" },
  { value: "5", label: "people in the first clinician training cohort" },
  { value: "Free", label: "to everyone in the cohort, because Meridian sponsored it" },
];

/** The Kenya project in three facts, on a navy band. */
export default function KenyaFacts({ heading }: { heading: string }) {
  return (
    <section className="bg-navy px-6 py-14 md:px-12 md:py-16">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-balance text-3xl font-bold text-white md:text-4xl">
          {heading}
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
