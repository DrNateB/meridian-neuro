import type { Quote } from "@/lib/dispatch-design";

/** A quote card set in live text, so it stays readable on a phone. */
export default function QuotePanel({
  quote,
  wide = false,
}: {
  quote: Quote;
  wide?: boolean;
}) {
  return (
    <figure
      className={`flex h-full flex-col justify-center rounded-2xl bg-teal text-white ${
        wide ? "px-8 py-14 text-center md:px-16 md:py-20" : "px-7 py-9 md:px-8"
      }`}
    >
      <blockquote>
        {quote.lead ? (
          <p className="mb-2 text-base leading-relaxed text-white/85">
            {quote.lead}
          </p>
        ) : null}
        <p
          className={`text-balance font-semibold leading-snug ${
            wide
              ? "mx-auto max-w-3xl text-2xl md:text-4xl md:leading-snug"
              : "text-xl md:text-[1.375rem] md:leading-snug"
          }`}
        >
          {quote.lead ? quote.text : `\u201c${quote.text}\u201d`}
        </p>
      </blockquote>
      <figcaption
        className={`text-sm text-white/85 ${wide ? "mt-8" : "mt-5"}`}
      >
        Dr. Nathan Brown
      </figcaption>
    </figure>
  );
}
