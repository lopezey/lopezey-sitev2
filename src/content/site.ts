export const site = {
  name: "Eder",
  // TODO(eder): swap in your full name if you want the surname on the site.
  fullName: "Eder",
  role: "Software engineer and game developer",
  // Hero introduction.
  headline: "I’m Eder. I make games.",
  intro:
    "I run Citradox, a one-person game studio. I build games and tools in Godot, from online cribbage to real-time strategy.",
  about: [
    "I build games in Godot and release them as Citradox, my one-person studio. Cribbage! is out on Steam with four AI difficulties and online play. Folly is a strategy prototype you can play in your browser.",
    "I like figuring out why things feel off, whether players are falling out of sync or a card animation looks wrong even though the math checks out.",
    "Outside of making games, I spend my time at the gym, climbing, fishing, and drawing.",
  ],
  /**
   * Drawn as a constellation. `x`/`y` are percentages of the plot area;
   * `link` is the index of the node this one connects to (null for the first).
   */
  interests: [
    {
      label: "Games",
      note: "Building them, mostly in Godot. Card games especially.",
      x: 12,
      y: 62,
      link: null,
    },
    {
      label: "Photography",
      note: "I also enjoy taking photos.",
      x: 33,
      y: 18,
      link: 0,
    },
    {
      label: "Music",
      note: "Making it. Rhythm is the part I keep chasing.",
      x: 54,
      y: 48,
      link: 1,
    },
    {
      label: "Drawing",
      note: "Character work and digital painting. The only thing here with no build step.",
      x: 76,
      y: 22,
      link: 2,
    },
    {
      label: "Fishing",
      note: "Where I do most of the actual thinking.",
      x: 90,
      y: 70,
      link: 3,
    },
  ],

  /**
   * Shown in the Now section. Update the date whenever you change the items,
   * so the block visibly reflects when it was last true.
   */
  now: {
    updated: "2026-09-06",
    items: [
      {
        title: "Cribbage!",
        status: "Released",
        note: "Out on Steam. I’m watching how people play it.",
        href: "/work/cribbage/",
        linkLabel: "View project",
      },
      {
        title: "Folly",
        status: "Prototype",
        note: "My real-time strategy prototype is playable in the browser.",
        href: "/work/folly/",
        linkLabel: "View project",
      },
      {
        title: "Drawing",
        status: "Lately",
        note: "I’ve been drawing more than I have in a while.",
        href: "/art/",
        linkLabel: "See the gallery",
      },
    ],
  },

  email: "hernandezeder2003@gmail.com",
  links: {
    // Citradox is the solo studio the games ship under.
    citradox: "https://citradox.com/",
    github: "https://github.com/lopezey",
    itch: "https://citradox.itch.io/",
  },
  url: "https://lopezey.com",
} as const;
