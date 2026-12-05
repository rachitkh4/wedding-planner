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
  colours: [ColourDot, ColourDot, ColourDot];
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
      colours: [
        { name: "Haldi yellow", hex: "#F2C230" },
        { name: "Marigold", hex: "#E8892B" },
        { name: "Ivory", hex: "#FFF4D6" },
      ],
    },
    {
      name: "Mayra / Bhaat",
      hindi: "मायरा / भात",
      day: "Saturday",
      date: "23rd January 2027",
      time: "2:30 PM",
      venue: "Hotel Palm Pacific, Kota",
      note: "The maternal family arrives with blessings and gifts.",
      colours: [
        { name: "Rani pink", hex: "#D6336C" },
        { name: "Saffron", hex: "#F08C2E" },
        { name: "Gold", hex: "#C9A227" },
      ],
    },
    {
      name: "Sagai & Sangeet",
      hindi: "सगाई व संगीत",
      day: "Saturday",
      date: "23rd January 2027",
      time: "6:00 PM onwards",
      venue: "Hotel Palm Pacific, Kota",
      note: "Rings, then music and dancing late into the night.",
      colours: [
        { name: "Wine", hex: "#6D1A36" },
        { name: "Gold", hex: "#C9A227" },
        { name: "Midnight", hex: "#1F2433" },
      ],
    },
    {
      name: "Nikasi & Baraat",
      hindi: "निकासी व बारात",
      day: "Sunday",
      date: "24th January 2027",
      time: "10:00 AM",
      venue: "Hotel Palm Pacific, Kota",
      note: "The groom sets out, with the whole baraat dancing along.",
      colours: [
        { name: "Kesariya", hex: "#F28C28" },
        { name: "Magenta", hex: "#C2185B" },
        { name: "Cream", hex: "#F6E7C1" },
      ],
    },
    {
      name: "Shubh Vivah · Phere",
      hindi: "शुभ विवाह · फेरे",
      day: "Sunday",
      date: "24th January 2027",
      time: "1:00 PM onwards",
      venue: "Hotel Palm Pacific, Kota",
      note: "Seven rounds of the sacred fire, seven promises.",
      colours: [
        { name: "Sindoori red", hex: "#A4161A" },
        { name: "Gold", hex: "#C9A227" },
        { name: "Ivory", hex: "#FFF8E7" },
      ],
    },
    {
      name: "Bidai",
      hindi: "विदाई",
      day: "Sunday",
      date: "24th January 2027",
      time: "4:30 PM",
      venue: "Hotel Palm Pacific, Kota",
      note: "A tearful, joyful farewell as Shefali sets out.",
      colours: [
        { name: "Peach", hex: "#F4C2A1" },
        { name: "Sage", hex: "#B5C99A" },
        { name: "Ivory", hex: "#FFF8E7" },
      ],
    },
  ] satisfies Celebration[],

  /**
   * Pre-wedding photos in /public/invitation/prewedding/. List file names here,
   * e.g. ["01.jpg", "02.jpg"]. While the list is empty the section is hidden.
   */
  preWeddingPhotos: [] as string[],
};
