export const site = {
  name: "lopezey",
  /**
   * `role` is metadata: it ends up in the page title and every shared link,
   * so it leads with the engineering. The hero says something else (see
   * `eyebrow`), because a visitor already has the whole page in front of them.
   */
  role: "Software engineer, games, AI and web",
  description: "lopezey webzone",

  /** The stack, set small above the headline. */
  eyebrow: "Godot · TypeScript · Local AI",

  /** The home page's opening statement. Set very large, split into channels. */
  headline: ["Games, bots,", "mods, and", "the rest"],

  intro:
    "I make games, a Discord AI, mods for the games I play, and websites. Most of it happens in Godot or TypeScript. Sometimes I draw. Sometimes I take pictures. Everything here is something I've enjoyed making.",

  about: [
    "I'm Eder. I make games, websites, and other things that seemed worth making. Cribbage! is the one that made it all the way to Steam. It's a four-player online card game I built in Godot and released under Citradox, which is currently just me.",
    "Right now I'm working on an isometric action roguelite about a raccoon trying to get its home back, and on AsaBot, an AI for my friends' Discord server that runs on my own hardware. I've also been making mods for Your Only Move Is HUSTLE.",
    "On the web side I usually work in TypeScript and Next.js. I've built sites on my own and worked on team projects where I handled the frontend and UI.",
    "I also draw and take photographs. The drawings are mostly characters, and the photos are usually taken close to home. When I'm not at a screen, I'm usually at the gym, climbing, or fishing.",
  ],

  email: "hello@lopezey.com",
  links: {
    citradox: "https://citradox.com/",
    github: "https://github.com/lopezey",
    itch: "https://citradox.itch.io/",
  },
  url: "https://lopezey.com",
} as const;
