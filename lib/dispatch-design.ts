// How each post is shown on the Dispatches page: one picture or one quote per
// post. The words of every quote are Dr. Brown's own, from the post.
import type { DispatchImage } from "@/lib/dispatches";

export type Quote = { lead?: string; text: string };

export type DispatchVisual =
  | { kind: "quote"; quote: Quote }
  | { kind: "photo"; image: DispatchImage; position?: string };

export const DISPATCH_VISUALS: Record<string, DispatchVisual> = {
  "when-it-rains-it-pours-in-a-good": {
    kind: "quote",
    quote: {
      text: "We started Meridian Neuro because we believe neurotherapy has arrived at an inflection point a half-century in the making.",
    },
  },
  "why-nairobi-and-why-now": {
    kind: "photo",
    position: "left center",
    image: { file: "flight-map.jpg", width: 700, height: 353, alt: "In-flight map showing the route from New York across the Atlantic and Africa to Nairobi" },
  },
  "dispatch-from-kenya-1": {
    kind: "photo",
    image: { file: "welcome-to-nairobi.jpg", width: 1800, height: 1350, alt: "Travelers under a lit \u201cWelcome to Nairobi\u201d sign in the airport at night" },
  },
  "dispatch-from-kenya-2": {
    kind: "photo",
    position: "center 40%",
    image: { file: "zoom-lecture.jpg", width: 1150, height: 918, alt: "Dr. Brown teaching at a laptop, with Dr. Wawira seated beside him" },
  },
  "dispatch-from-kenya-3": {
    kind: "photo",
    position: "center 70%",
    image: { file: "usiu-atrium.jpg", width: 720, height: 810, alt: "The glass-roofed atrium of the USIU-Africa Humanities and Social Sciences building, lined with trees and plants" },
  },
  "dispatch-from-kenya-4": {
    kind: "photo",
    image: { file: "lions.jpg", width: 1800, height: 876, alt: "Lions walking through tall golden grass on the savannah" },
  },
  "dispatch-from-kenya-5": {
    kind: "photo",
    position: "center 70%",
    image: { file: "ewuaso-visit.jpg", width: 1800, height: 1417, alt: "Dr. Wawira, Emily, and Dr. Brown in front of the Ewuaso Health Center" },
  },
  "dispatch-from-kenya-6": {
    kind: "photo",
    position: "center bottom",
    image: { file: "usiu-steps.jpg", width: 1428, height: 1500, alt: "A group standing on the steps of the School of Humanities and Social Sciences at USIU-Africa" },
  },
  "dispatch-from-kenya-7": {
    kind: "photo",
    position: "center 40%",
    image: { file: "first-device.jpg", width: 1087, height: 811, alt: "Dr. Brown handing a small black case to Dr. Wawira in a garden" },
  },
  "the-frame-was-there-all-along": {
    kind: "photo",
    image: { file: "homecoming.jpg", width: 1800, height: 900, alt: "Illustration of a woman walking into a warm room from a doorway that opens onto the savannah" },
  },
  "dispatch-from-kenya-8": {
    kind: "quote",
    quote: {
      lead: "One of my own mentors once told me that",
      text: "the best way to begin is just to begin.",
    },
  },
};

export const PATHWAY_QUOTE: Quote = {
  text: "Our aspiration is to establish a sustainable pathway by which clinicians in East Africa can become neurotherapists.",
};
