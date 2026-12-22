export const site = {
  name: "lopezey",
  /**
   * `role` is metadata: it ends up in the page title and every shared link,
   * so it leads with the engineering. The hero says something else (see
   * `eyebrow`), because a visitor already has the whole page in front of them.
   */
  role: "Software engineer, games, AI and web",
  description: "lopezey webzone",

  /** The home page opens with the name and this short bio. */
  headline: "Eder",

  /**
   * Paragraphs of the bio. A string is plain text, `em` is the italic lead,
   * and `href` makes a link (external when it starts with http).
   */
  bio: [
    [
      { em: "Making games." },
      " Building in Godot and TypeScript. Running ",
      { text: "AsaBot", href: "/work/asabot/" },
      ", an AI for Discord, on my own hardware. Lead Developer at ",
      { text: "Citradox", href: "https://citradox.com/" },
      ".",
    ],
    [
      "In the past I've released ",
      {
        text: "Cribbage!",
        href: "https://store.steampowered.com/app/4984120/",
      },
      " on Steam, built a site for ",
      { text: "Grim Lucius", href: "https://farkel-site.pages.dev/" },
      ", and made ",
      {
        text: "Gear HUD",
        href: "https://steamcommunity.com/sharedfiles/filedetails/?id=3860118776",
      },
      ", ",
      {
        text: "Your Only Select",
        href: "https://steamcommunity.com/sharedfiles/filedetails/?id=3857049783",
      },
      " and ",
      {
        text: "Your Only HUD",
        href: "https://github.com/lopezey/YourOnlyHUD",
      },
      " for YOMI Hustle.",
    ],
  ],

  about: [
    "I'm Eder. I make games, websites, and other things that seemed worth making. Cribbage! is the one that made it all the way to Steam. It's a four-player online card game I built in Godot and released under Citradox, which is currently just me.",
    "Right now I'm working on an isometric action roguelite about a raccoon trying to get its home back, and on AsaBot, an AI for Discord that runs on my own hardware. I've also been making mods for Your Only Move Is HUSTLE.",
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
