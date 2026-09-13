/**
 * TODO(eder): everything in `intro`, `about` and `now` is drafted from the
 * previous site and is meant to sound like you, not to be final. Read it
 * before this goes public and rewrite anything that isn't how you'd say it.
 */
export const site = {
  name: "lopezey",
  // TODO(eder): add your surname if you want it on the site.
  fullName: "Eder",
  /**
   * `role` is metadata: it ends up in the page title and every shared link,
   * so it leads with the engineering. The hero says something else (see
   * `eyebrow`), because a visitor already has the whole page in front of them.
   */
  role: "Software engineer, games and web",
  description:
    "lopezey webzone",

  /** The stack, set small above the headline. */
  eyebrow: "Godot · TypeScript · Next.js",

  /** The home page's opening statement. Set very large, split into channels. */
  headline: ["Games, and", "everything", "around them"],

  intro:
    "I make games, websites, and whatever else catches my interest. Most of my game work happens in Godot, while the web side tends to involve TypeScript and Next.js. Sometimes I draw. Sometimes I take pictures. Everything here is something I've enjoyed making.",

  about: [
    "I'm Eder. I make games, websites, and other things that seemed worth making. Cribbage! is the one that made it all the way to Steam: a four-player online card game I built in Godot and released under Citradox, which is currently just me.",
    "Right now I'm working on Shapes, a roguelike built around the idea that the number of sides your character has determines what they are good at. Before that there was Folly, a real-time strategy prototype that stayed a prototype.",
    "On the web side I usually work in TypeScript and Next.js. I've built sites on my own and worked on team projects where I handled the frontend, which mostly means deciding what should be on the screen, how it should behave, and what can be left out.",
    "I also draw and take photographs. The drawings are mostly characters, and the photos are usually taken close to home. When I'm not at a screen, I'm usually at the gym, climbing, or fishing.",
  ],

  /**
   * Shown on the home page. Update `updated` whenever the items change, so the
   * block visibly admits how current it is.
   */
  now: {
    updated: "2026-09-08",
    items: [
      {
        label: "Released",
        title: "Cribbage!",
        note: "Out on Steam. Watching how people actually play it.",
        href: "/work/cribbage/",
      },
      {
        label: "Building",
        title: "Shapes",
        note: "A roguelike where your side count is your character sheet.",
        href: "/work/shapes/",
      },
      {
        label: "Lately",
        title: "Drawing",
        note: "More than I have in a long time.",
        href: "/art/",
      },
    ],
  },

  email: "hello@lopezey.com",
  links: {
    citradox: "https://citradox.com/",
    github: "https://github.com/lopezey",
    itch: "https://citradox.itch.io/",
  },
  url: "https://lopezey.com",
} as const;
