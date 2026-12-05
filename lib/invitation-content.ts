/**
 * Everything shown on the printed-card invitation at /invitation.
 * Edit the text here; the page picks it up on the next build.
 *
 * Images go in /public/invitation/ (see the README there).
 */

export type ColourDot = { name: string; hex: string };

export type Celebration = {
  name: string;
  /** Short line in Hindi, shown under the name. Leave "" to hide it. */
  hindi: string;
  day: string;
  date: string;
  time: string;
  venue: string;
  note: string;
  /** Dress-code colours, shown under the card. Leave out for events without one. */
  theme?: { text: string; colours: [ColourDot, ColourDot, ColourDot] };
};

export const invitation = {
  groom: "Rachit",
  bride: "Shefali",
  monogram: ["R", "S"] as const,

  dateLong: "Sunday, 24th January 2027",
  dateDay: "Sunday",
  dateNumeric: "24 · 01 · 2027",

  venueName: "Hotel Palm Pacific",
  venueCity: "Kota, Rajasthan",
  mapsQuery: "Hotel Palm Pacific, Kota, Rajasthan",

  /** "Add to Google Calendar" from the date button. Times are India time (YYYYMMDDTHHMMSS). */
  calendar: {
    title: "Wedding of Rachit & Shefali",
    start: "20270124T130000",
    end: "20270124T170000",
    details:
      "Shubh Vivah · Phere from 1:00 PM, Bidai at 4:30 PM.\nCelebrations begin on Saturday 23rd January with Haldi at 10:00 AM.",
  },

  ganesh: {
    title: "ॐ श्री गणेशाय नमः",
    shloka: [
      "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।",
      "निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥",
    ],
    /** Optional artwork in /public/invitation/, e.g. "ganesh.png". "" draws the gold Om instead. */
    image: "",
  },

  /** Names under "With the blessings of". Add "Late" or "Smt." as your family writes it. */
  blessingsOf: ["Shri Radheshyamji Khandelwal"],

  family: "Khandelwal Family",

  celebrations: [
    {
      name: "Haldi",
      hindi: "हल्दी",
      day: "Saturday",
      date: "23rd January 2027",
      time: "10:00 AM",
      venue: "Hotel Palm Pacific, Kota",
      note: "A morning of turmeric, laughter and marigolds.",
      theme: {
        text: "Pink and orange",
        colours: [
          { name: "Rani pink", hex: "#E0457B" },
          { name: "Peach", hex: "#F6A04D" },
          { name: "Orange", hex: "#EE7623" },
        ],
      },
    },
    {
      name: "Mayra / Bhaat",
      hindi: "मायरा / भात",
      day: "Saturday",
      date: "23rd January 2027",
      time: "2:30 PM",
      venue: "Hotel Palm Pacific, Kota",
      note: "The maternal family arrives with blessings and gifts.",
    },
    {
      name: "Sagai & Sangeet",
      hindi: "सगाई व संगीत",
      day: "Saturday",
      date: "23rd January 2027",
      time: "6:00 PM onwards",
      venue: "Hotel Palm Pacific, Kota",
      note: "Rings, then music and dancing late into the night.",
      theme: {
        text: "Black and gold tones",
        colours: [
          { name: "Black", hex: "#141414" },
          { name: "Gold", hex: "#C9A227" },
          { name: "Champagne", hex: "#E8D4A2" },
        ],
      },
    },
    {
      name: "Nikasi & Baraat",
      hindi: "निकासी व बारात",
      day: "Sunday",
      date: "24th January 2027",
      time: "10:00 AM",
      venue: "Hotel Palm Pacific, Kota",
      note: "The groom sets out, with the whole baraat dancing along.",
    },
    {
      name: "Shubh Vivah\u00a0· Phere",
      hindi: "शुभ विवाह · फेरे",
      day: "Sunday",
      date: "24th January 2027",
      time: "1:00 PM onwards",
      venue: "Hotel Palm Pacific, Kota",
      note: "Seven rounds of the sacred fire, seven promises.",
      theme: {
        text: "Royal pastels, white and pink",
        colours: [
          { name: "Blush pink", hex: "#F4C2C2" },
          { name: "White", hex: "#FFFFFF" },
          { name: "Lavender", hex: "#D8C8E8" },
        ],
      },
    },
    {
      name: "Bidai",
      hindi: "विदाई",
      day: "Sunday",
      date: "24th January 2027",
      time: "4:30 PM",
      venue: "Hotel Palm Pacific, Kota",
      note: "A tearful, joyful farewell as Shefali sets out.",
    },
  ] satisfies Celebration[],

  /**
   * Pre-wedding photos in /public/invitation/prewedding/. List file names here,
   * e.g. ["01.jpg", "02.jpg"]. While the list is empty the section is hidden.
   */
  preWeddingPhotos: [] as string[],
};
