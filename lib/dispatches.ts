// The Headstrong posts about Meridian and Kenya, in the order to read them.
// To add a post, put it at the end of the right part (or add a part).

export const HEADSTRONG_URL = "https://nathanbrownphd.substack.com";

export type DispatchImage = {
  /** File in public/dispatches. */
  file: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
};

export type Dispatch = {
  slug: string;
  label?: string;
  title: string;
  date: string;
  author: string;
  summary: string;
  /** The picture that leads the post in Headstrong. */
  image?: DispatchImage;
  /** A second picture from the post. */
  detail?: DispatchImage;
  /** Quote cards from the post. */
  cards?: DispatchImage[];
};

export type DispatchPart = { heading: string; posts: Dispatch[] };

const DR_BROWN = "Dr. Nathan Brown";

export const DISPATCH_PARTS: DispatchPart[] = [
  {
    heading: "Before the visit",
    posts: [
      {
        slug: "when-it-rains-it-pours-in-a-good",
        title: "When It Rains It Pours\u2014 in a Good Way",
        date: "2026-05-11",
        author: DR_BROWN,
        summary:
          "Dr. Brown introduces the Meridian Foundation for Neurotherapy, which he founded with several colleagues, and its four commitments: research, training, access, and awareness.",
        image: { file: "card-inflection-point.jpg", width: 1200, height: 592, alt: "Quote card: “We started Meridian Neuro because we believe neurotherapy has arrived at an inflection point a half-century in the making.” Nathan Brown, PhD" },
      },
      {
        slug: "why-nairobi-and-why-now",
        title: "Why Kenya\u2014 And Why Now",
        date: "2026-05-12",
        author: DR_BROWN,
        summary:
          "Why Meridian\u2019s first project is in Nairobi: an invitation from United States International University\u2013Africa (USIU-Africa), and the hope of a sustainable pathway by which clinicians in East Africa can become neurotherapists.",
        image: { file: "flight-map.jpg", width: 700, height: 353, alt: "In-flight map showing the route from New York across the Atlantic and Africa to Nairobi" },
        cards: [{ file: "card-sustainable-pathway.jpg", width: 1200, height: 592, alt: "Quote card: “Our aspiration is to establish a sustainable pathway by which clinicians in East Africa can become neurotherapists.” Nathan Brown, PhD" }],
      },
    ],
  },
  {
    heading: "The week in Nairobi",
    posts: [
      {
        slug: "dispatch-from-kenya-1",
        label: "Dispatch #1",
        title: "Smoke in a Blue Sky",
        date: "2026-05-26",
        author: DR_BROWN,
        summary:
          "Dr. Brown lands in Nairobi as a nationwide transport strike closes the roads. The first lecture moves to Zoom, and a week of learning to let go of control begins.",
        image: { file: "welcome-to-nairobi.jpg", width: 1800, height: 1350, alt: "Travelers under a lit “Welcome to Nairobi” sign in the airport at night" },
      },
      {
        slug: "dispatch-from-kenya-2",
        label: "Dispatch #2",
        title: "Nine Thousand Miles\u2014 and the Last 10 are the Longest",
        date: "2026-05-28",
        author: DR_BROWN,
        summary:
          "With the last ten miles to campus closed, he teaches online instead. More than 180 people sign in, and then they start asking how they can learn to do this work.",
        image: { file: "zoom-lecture.jpg", width: 1150, height: 918, alt: "Dr. Brown teaching at a laptop, with Dr. Wawira seated beside him", caption: "Monday’s lecture, unexpectedly by Zoom, with Dr. Wawira assisting." },
      },
      {
        slug: "dispatch-from-kenya-3",
        label: "Dispatch #3",
        title: "The Psychologist Who Drove For Hours",
        date: "2026-05-30",
        author: DR_BROWN,
        summary:
          "A clinician who serves a small community seven hours outside Nairobi makes the drive to campus, hoping to meet in person. She is looking for a new tool for the people she serves.",
        image: { file: "usiu-atrium.jpg", width: 720, height: 810, alt: "A long glass-roofed atrium lined with trees and plants", caption: "The USIU-Africa Humanities and Social Sciences building." },
        detail: { file: "baboon.jpg", width: 1208, height: 1500, alt: "A baboon crossing a paved road, with a car behind it", caption: "Even on days with no strike, the roads outside of Nairobi are never boring." },
      },
      {
        slug: "dispatch-from-kenya-4",
        label: "Dispatch #4",
        title:
          "Committed to the Hunt, Unattached to the Outcome: What Five Sleeping Lions Taught Me About Readiness",
        date: "2026-05-31",
        author: DR_BROWN,
        summary:
          "On the Maasai Mara, five lions rest, watch, and begin again. Dr. Brown reflects on readiness, patience, and committing to the work without holding on to the outcome.",
        image: { file: "lions.jpg", width: 1800, height: 876, alt: "Lions walking through tall golden grass on the savannah" },
        detail: { file: "pumua-centre.jpg", width: 1800, height: 1398, alt: "Three people in conversation around a glass table", caption: "Br. Fabiano, Dr. Wawira, and Dr. Brown at the Pumua Centre, taking a brief break from Zooming." },
      },
      {
        slug: "dispatch-from-kenya-5",
        label: "Dispatch #5",
        title: "Gratitude Is Not About What You Have.",
        date: "2026-06-03",
        author: DR_BROWN,
        summary:
          "At a village health center, Dr. Brown asks the lead community health worker what one thing she would wish for. Her answer changes how he thinks about gratitude.",
        image: { file: "ewuaso-health-center.jpg", width: 1800, height: 885, alt: "The front of the Ewuaso Health Center, a low white and green building", caption: "The health center at the far edge of the village, at dusk." },
        detail: { file: "ewuaso-visit.jpg", width: 1800, height: 1417, alt: "Three people standing in front of the Ewuaso Health Center", caption: "Left to right: Dr. Wawira, Emily, and Dr. Brown, at the Ewuaso Health Center." },
      },
      {
        slug: "dispatch-from-kenya-6",
        label: "Dispatch #6",
        title: "Compatriots",
        date: "2026-06-15",
        author: DR_BROWN,
        summary:
          "The strike lifts, and Dr. Brown finally meets colleagues at USIU-Africa in person. Nothing is signed yet. What begins is a shared direction, and the first small steps.",
        image: { file: "usiu-steps.jpg", width: 1428, height: 1500, alt: "A group standing on the steps of a tall building marked School of Humanities & Social Sciences", caption: "On the steps of the School of Humanities and Social Sciences at USIU-Africa." },
      },
      {
        slug: "dispatch-from-kenya-7",
        label: "Dispatch #7",
        title: "Neurotherapy: A Kenyan Psychologist\u2019s Perspective",
        date: "2026-06-24",
        author: "Dr. Mercy Wawira",
        summary:
          "Dr. Wawira, a clinical psychologist in Nairobi, tells the story of the week from her side: the gap she sees in her own practice, what neurotherapy could add, and why she believes Kenya is ready.",
        image: { file: "first-device.jpg", width: 1087, height: 811, alt: "Dr. Brown handing a small black case to Dr. Wawira in a garden", caption: "Dr. Mercy Wawira accepts a gift from the Meridian Foundation: the first neurofeedback device that will be used to train neurotherapists in Kenya." },
      },
    ],
  },
  {
    heading: "Looking back",
    posts: [
      {
        slug: "the-frame-was-there-all-along",
        title: "The Frame Was There All Along",
        date: "2026-06-29",
        author: DR_BROWN,
        summary:
          "Dr. Brown looks back on the week through the Four Harmonies, the framework behind Headstrong: Base, Bonds, Agency, and Meaning.",
        image: { file: "frame-cover.jpg", width: 1600, height: 840, alt: "Headstrong cover art: an engraved brain over a savannah, with the title The Frame Was There All Along" },
        detail: { file: "homecoming.jpg", width: 1800, height: 900, alt: "Illustration of a woman walking into a warm room from a doorway that opens onto the savannah", caption: "Some homecomings are inward." },
      },
    ],
  },
  {
    heading: "The first training cohort",
    posts: [
      {
        slug: "dispatch-from-kenya-8",
        label: "Dispatch #8",
        title: "The Best Way to Begin Is to Begin",
        date: "2026-12-31",
        author: DR_BROWN,
        summary:
          "In the fall, five people in Kenya took part in the first clinician training cohort, sponsored by Meridian. Dr. Brown reports on where the project stands, what was difficult, and what comes next.",
        image: { file: "first-device.jpg", width: 1087, height: 811, alt: "Dr. Brown handing a small black case to Dr. Wawira in a garden" },
        cards: [{ file: "card-gym.jpg", width: 1200, height: 675, alt: "Quote card: “If you only go to the gym once or twice a week, you are not going to get in shape. You are just going to get sore.”" }, { file: "card-begin.jpg", width: 1200, height: 675, alt: "Quote card: “One of my own mentors once told me that the best way to begin is just to begin.”" }],
      },
    ],
  },
];

export const dispatchUrl = (slug: string) => `${HEADSTRONG_URL}/p/${slug}`;

export function formatDispatchDate(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}
