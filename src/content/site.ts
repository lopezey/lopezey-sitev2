/**
 * TODO(eder): everything in `intro`, `about` and `now` is drafted from the
 * previous site and is meant to sound like you, not to be final. Read it
 * before this goes public and rewrite anything that isn't how you'd say it.
 */
export const site = {
  name: "Eder",
  // TODO(eder): add your surname if you want it on the site.
  fullName: "Eder",
  /**
   * `role` is metadata: it ends up in the page title and every shared link,
   * so it leads with the engineering. The hero says something else (see
   * `eyebrow`), because a visitor already has the whole page in front of them.
   */
  role: "Software engineer, games and web",
  description:
    "I’m Eder, a software engineer making games and web apps. Explore my projects, drawings, and photography.",

  /** The stack, set small above the headline. */
  eyebrow: "Godot · TypeScript · Next.js",

  /** The home page's opening statement. Set very large, split into channels. */
  headline: ["Games, and", "everything", "around them"],

  intro:
    "One game on Steam, a roguelike in progress, and a prototype in a browser, all built solo in Godot. Web work in TypeScript and Next.js, including a frontend I owned for a team of three. Drawings and photographs further down. Those are mine alone too.",

  about: [
    "I'm Eder, and I build games and the web software around them, mostly on my own. The one that has shipped is Cribbage!, a four-player online card game with AI opponents that I built in Godot and released on Steam under Citradox, which is a studio of one. What I am building now is Shapes, a roguelike where the number of sides you have decides every stat you have, and where two people can be in the same run. Folly, before it, was a real-time strategy prototype that stayed one.",
    "Away from games I work in TypeScript and Next.js. Grim Lucius is an artist site that I designed and built by myself. On PetChart and a classroom gamification app I owned the frontend for a team of three, which mostly meant deciding what belonged on a screen and what did not.",
    "I also draw and take photographs. The drawings are mostly characters, in digital painting and line work, and the photographs are taken close to home. Nobody is waiting on either of them, which is the reason I keep making them.",
    "When I am not at a screen I am at the gym, on a climbing wall, or out fishing.",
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

  email: "hernandezeder2003@gmail.com",
  links: {
    citradox: "https://citradox.com/",
    github: "https://github.com/lopezey",
    itch: "https://citradox.itch.io/",
  },
  url: "https://lopezey.com",
} as const;
