// The Headstrong posts about Meridian and Kenya, in the order to read them.
// To add a post, put it at the end of the right part (or add a part).

export const HEADSTRONG_URL = "https://nathanbrownphd.substack.com";

export type Dispatch = {
  slug: string;
  label?: string;
  title: string;
  date: string;
  author: string;
  summary: string;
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
      },
      {
        slug: "why-nairobi-and-why-now",
        title: "Why Kenya\u2014 And Why Now",
        date: "2026-05-12",
        author: DR_BROWN,
        summary:
          "Why Meridian\u2019s first project is in Nairobi: an invitation from United States International University\u2013Africa (USIU-Africa), and the hope of a sustainable pathway by which clinicians in East Africa can become neurotherapists.",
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
      },
      {
        slug: "dispatch-from-kenya-2",
        label: "Dispatch #2",
        title: "Nine Thousand Miles\u2014 and the Last 10 are the Longest",
        date: "2026-05-28",
        author: DR_BROWN,
        summary:
          "With the last ten miles to campus closed, he teaches online instead. More than 180 people sign in, and then they start asking how they can learn to do this work.",
      },
      {
        slug: "dispatch-from-kenya-3",
        label: "Dispatch #3",
        title: "The Psychologist Who Drove For Hours",
        date: "2026-05-30",
        author: DR_BROWN,
        summary:
          "A clinician who serves a small community seven hours outside Nairobi makes the drive to campus, hoping to meet in person. She is looking for a new tool for the people she serves.",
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
      },
      {
        slug: "dispatch-from-kenya-5",
        label: "Dispatch #5",
        title: "Gratitude Is Not About What You Have.",
        date: "2026-06-03",
        author: DR_BROWN,
        summary:
          "At a village health center, Dr. Brown asks the lead community health worker what one thing she would wish for. Her answer changes how he thinks about gratitude.",
      },
      {
        slug: "dispatch-from-kenya-6",
        label: "Dispatch #6",
        title: "Compatriots",
        date: "2026-06-15",
        author: DR_BROWN,
        summary:
          "The strike lifts, and Dr. Brown finally meets colleagues at USIU-Africa in person. Nothing is signed yet. What begins is a shared direction, and the first small steps.",
      },
      {
        slug: "dispatch-from-kenya-7",
        label: "Dispatch #7",
        title: "Neurotherapy: A Kenyan Psychologist\u2019s Perspective",
        date: "2026-06-24",
        author: "Dr. Mercy Wawira",
        summary:
          "Dr. Wawira, a clinical psychologist in Nairobi, tells the story of the week from her side: the gap she sees in her own practice, what neurotherapy could add, and why she believes Kenya is ready.",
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
