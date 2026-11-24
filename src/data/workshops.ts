import type { ImageAsset, Workshop } from "@/types";

/** All details from the brand's workshop posts of 2 Nov and 10 Nov 2026. */
export const concreteArtWorkshop: Workshop = {
  id: "concrete-art-workshop",
  name: "Concrete Art Workshop",
  motto: "Create · Paint · Take Home",
  summary:
    "A relaxed evening of painting your own concrete pieces with step-by-step guidance. You go home with everything you make.",
  includes: [
    "Ready-made concrete pieces to paint",
    "Step-by-step guidance",
    "Painting techniques & colour mixing",
    "All materials and tools provided",
    "Take your creations home",
  ],
  makes: ["Trays", "Coasters", "Candle holders", "Vases", "Keychains"],
  durationLabel: "90 minutes",
  timeLabel: "5:00 – 6:30 PM",
  location: "Pop Up Hyd, Hyderabad",
  pricing: [
    { label: "Early bird", amount: 1800 },
    { label: "Regular", amount: 2000 },
  ],
  sessions: [
    {
      date: "2026-11-04T17:00:00+05:00",
      label: "Wednesday, 4 November 2026",
      note: "First session",
      sourcePost: "https://www.instagram.com/clayand_crystal/p/DfQA2LusiKZ/",
    },
    {
      date: "2026-11-15T17:00:00+05:00",
      label: "Sunday, 15 November 2026",
      note: "Back by popular demand",
      sourcePost: "https://www.instagram.com/clayand_crystal/p/Dfkl_c9hLc_/",
    },
  ],
};

/** Vertical frames from the workshop reels. */
export const workshopReels: { image: ImageAsset; caption: string; href: string }[] = [
  {
    image: {
      src: "/images/workshops/evening-venue.jpg",
      alt: "Workshop tables set with paint trays and roses under warm lights",
      width: 361,
      height: 640,
    },
    caption: "The table is set",
    href: "https://www.instagram.com/clayand_crystal/reel/Df16hT-MLis/",
  },
  {
    image: {
      src: "/images/workshops/imagination.jpg",
      alt: "Paints, a candle and thank-you cards on a terrazzo workshop table",
      width: 361,
      height: 640,
    },
    caption: "Imagination, made real",
    href: "https://www.instagram.com/clayand_crystal/reel/DfVTW1Es04_/",
  },
  {
    image: {
      src: "/images/workshops/little-mess.jpg",
      alt: "Paint tubes, roses and personalised thank-you cards mid-workshop",
      width: 361,
      height: 640,
    },
    caption: "A little mess, a lot of art",
    href: "https://www.instagram.com/clayand_crystal/reel/DfU80uCs6W-/",
  },
];
