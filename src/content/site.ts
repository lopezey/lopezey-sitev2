/**
 * TODO(eder): everything in `intro`, `about` and `now` is drafted from the
 * previous site and is meant to sound like you, not to be final. Read it
 * before this goes public and rewrite anything that isn't how you'd say it.
 */
export const site = {
  name: "Eder",
  // TODO(eder): add your surname if you want it on the site.
  fullName: "Eder",
  role: "Games, drawings, photographs",
  description:
    "Eder makes games under Citradox, draws, and takes photographs. Cribbage! is on Steam; the pictures are here.",

  /** The home page's opening statement. Set very large, split into channels. */
  headline: ["I make", "games and", "pictures"],

  intro:
    "I build games in Godot and ship them as Citradox, a studio of one. The rest of the time I am drawing, or out somewhere after dark with a camera.",

  about: [
    "I've been making games on my own for a while, under the name Citradox — which is mostly just me and a Godot project open later at night than I meant.",
    "The part I actually like is working out why something feels off. Players drifting out of sync. A card animation that looks wrong even when the maths checks out. The bug is almost never where I first decided it was, which is a thing I keep relearning.",
    "Drawing and photography are the two things I make that nobody is waiting on. No build step, no bug tracker, no patch notes. Characters mostly, and photographs mostly at night, usually within a few miles of home.",
    "Otherwise: the gym, climbing, and fishing. Fishing is where most of the actual thinking happens.",
  ],

  /**
   * Shown on the home page. Update `updated` whenever the items change, so the
   * block visibly admits how current it is.
   */
  now: {
    updated: "2026-09-06",
    items: [
      {
        label: "Released",
        title: "Cribbage!",
        note: "Out on Steam. Watching how people actually play it.",
        href: "/work/cribbage/",
      },
      {
        label: "Prototype",
        title: "Folly",
        note: "Real-time strategy, playable in the browser.",
        href: "/work/folly/",
      },
      {
        label: "Lately",
        title: "Drawing",
        note: "More than I have in a long time.",
        href: "/art/",
      },
    ],
  },

  email: "hernandezeder2003@gmail.com",
  links: {
    citradox: "https://citradox.com/",
    github: "https://github.com/lopezey",
    itch: "https://citradox.itch.io/",
  },
  url: "https://lopezey.com",
} as const;
