export type ProjectSection = {
  heading: string;
  body: string[];
  list?: string[];
};

export const projectKinds = {
  game: "Games",
  tool: "Bots and tools",
  mod: "Mods",
  web: "Web and apps",
} as const;

export type ProjectKind = keyof typeof projectKinds;

export type Project = {
  slug: string;
  title: string;
  kind: ProjectKind;
  /** One line for the home page index, where the tagline is too long. */
  short: string;
  tagline: string;
  year: number;
  role: string;
  status: string;
  stack: string[];
  links: {
    live?: string;
    liveLabel?: string;
    /** The same mod on mod.io, for players who don't use the Workshop. */
    modio?: string;
    repo?: string;
  };
  /**
   * Optional. Without one the card falls back to a typographic treatment —
   * better than a placeholder, and it means a project can ship before a
   * screenshot exists.
   */
  cover?: { src: string; alt: string; width: number; height: number };
  preview?: { src: string; label: string };
  body: ProjectSection[];
};

/** Covers live in public/work/ as webp. */
const allProjects: Project[] = [
  {
    slug: "cribbage",
    kind: "game",
    short: "Online Cribbage for up to four players, out on Steam.",
    title: "Cribbage!",
    tagline:
      "The classic card game, with four AI difficulties and online play for up to four people. It's out now on Steam.",
    year: 2026,
    role: "Solo: design, gameplay, networking, UI",
    status: "Released",
    stack: ["Godot", "GDScript", "Steam"],
    links: {
      live: "https://store.steampowered.com/app/4984120/",
      liveLabel: "Get it on Steam",
    },
    cover: {
      src: "/work/cribbage.webp",
      alt: "The Cribbage! store art: four spade cards fanned above the pixel wordmark, with colored pegs, on green felt.",
      width: 920,
      height: 430,
    },
    body: [
      {
        heading: "Why Cribbage is weird",
        body: [
          "Cribbage is awkward to turn into a video game. Everyone puts cards into a shared crib before the hand starts, then there's pegging, where the running count matters, and then scoring, where the same cards count in a completely different way.",
          "Online play made it a lot harder. With up to four players, everyone's game has to agree on which phase it's in, whose turn it is, what each player can see, and what happens when somebody drags a card where it shouldn't go.",
        ],
      },
      {
        heading: "What shipped",
        body: ["It runs on Windows, macOS, Linux and SteamOS."],
        list: [
          "Four AI difficulties for solo play",
          "Online play with up to three friends",
          "A real pegging board",
          "Hands get scored for you, counted the way you'd count them yourself",
          "Customization you unlock by playing",
        ],
      },
      {
        heading: "Where it stands",
        body: [
          "Cribbage! is out on Steam and, for once, I can call one of my games finished. I still fix things when they come up, but most of my time goes into whatever I'm making next.",
        ],
      },
    ],
  },
  {
    slug: "untitled-roguelite",
    kind: "game",
    short: "An isometric action roguelite where you play a raccoon.",
    title: "Untitled Roguelite",
    tagline:
      "An isometric action roguelite inspired by games like Hades and Risk of Rain.",
    year: 2026,
    role: "Game development",
    status: "In progress",
    stack: ["Godot", "GDScript"],
    links: {},
    cover: {
      src: "/work/untitled-roguelite.webp",
      alt: "A raccoon strikes the red Spider Queen in a pixelated forest clearing.",
      width: 1600,
      height: 960,
    },
    preview: {
      src: "/work/untitled-roguelite-preview.mp4",
      label: "Gameplay clip of the raccoon fighting the Spider Queen",
    },
    body: [
      {
        heading: "A run through the wilds",
        body: [
          "Each run sends you through a new, randomly generated, set of maps. You can search camps and ruins for loot or head for the lair, where a guardian stands between you and the next trail. The longer you stay out, the tougher the creatures get.",
        ],
      },
      {
        heading: "Fighting as the raccoon",
        body: [
          "The raccoon can roll through an attack and come out of it with a lunge, sweep enemies away with its tail, or vanish in a puff of smoke and get the first hit in. I’m building it in Godot with 3D models rendered in a pixel-art style.",
        ],
      },
    ],
  },
  {
    slug: "asabot",
    kind: "tool",
    short: "An AI for Discord that runs on my own hardware.",
    title: "AsaBot",
    tagline:
      "An AI I built for Discord. She hangs out in voice calls, answers when you tag her, and runs on my own hardware.",
    year: 2026,
    role: "Solo",
    status: "Live",
    stack: ["TypeScript", "Node.js", "Python", "Ollama", "Whisper", "Docker"],
    links: {
      repo: "https://github.com/lopezey/asabot",
    },
    cover: {
      src: "/work/asabot.webp",
      alt: "The AsaBot logo: a crocheted plushie with a black bob, a black pinafore with an orange ring and white sleeves, sitting against a pale gray wall inside a circle crop.",
      width: 800,
      height: 800,
    },
    body: [
      {
        heading: "What she does",
        body: [
          "You can tag Asa in a channel, reply to her or DM her, and she remembers what you were talking about. Run /join and she'll hop into the voice channel and talk with everyone, and if you talk over her she stops and lets you finish.",
        ],
        list: [
          "In voice, faster-whisper turns what you say into text, a local Ollama model writes her reply, and Kokoro reads it out in her voice",
          "She can look at screenshots and images, and she answers voice messages out loud",
          "She searches Bing, Google News, Steam News and Wikipedia when a question needs current info",
          "She makes images and memes with ComfyUI, SD-Turbo or Pollinations",
          "She reads old chat history to pick up how the group talks, down to the slang and emoji",
          "She remembers things between sessions, and anyone can check or clear what she knows with /memory",
        ],
      },
      {
        heading: "New in December",
        body: ["The latest round of features:"],
        list: [
          "Asa Wrapped, a recap of the month or year with the top talkers, everyone's signature words, the most reacted message and a few roast awards. It can post itself on the 1st of every month",
          "Who Said It?, where she quotes a real message from the server and everyone guesses who sent it, with a leaderboard",
          "A server butler for my Unraid box. She keeps an eye on the disks, parity checks and Docker containers, messages me when something changes, and can answer stuff like “is plex down?”",
          "Telegram, so I can text her from my phone. It shares memory with her Discord DMs",
        ],
      },
      {
        heading: "Running her at home",
        body: [
          "The chat, speech and voice models all run locally. On Windows a little tray app starts and stops everything together, and on my Unraid server she's one Docker container you install from a template.",
          "If you set the models to auto, she picks ones that fit the machine, whether that's a GPU with 12 GB of VRAM or a CPU-only mini PC.",
        ],
      },
    ],
  },
  {
    slug: "your-only-hud",
    kind: "mod",
    short: "A HUD editor for YOMI Hustle where you can draw your own.",
    title: "Your Only HUD",
    tagline:
      "A HUD editor for Your Only Move Is HUSTLE. Move, resize and recolor every piece, or draw your own from scratch.",
    year: 2026,
    role: "Solo",
    status: "In progress",
    stack: ["Godot", "GDScript"],
    links: {
      repo: "https://github.com/lopezey/YourOnlyHUD",
    },
    cover: {
      src: "/work/your-only-hud.webp",
      alt: "A YOMI Hustle match between Ninja and Cowboy with a HUD made in the editor: slanted yellow health bars, blue Burst bars, spiked portrait frames and a spiked timer in the center.",
      width: 1280,
      height: 720,
    },
    body: [
      {
        heading: "What you can change",
        body: [
          "I wanted people to be able to build a HUD of their own instead of picking from presets. The editor is in the game under Customize > HUD Styles and uses the same look as the game's own menus.",
        ],
        list: [
          "Health bars, portraits, names, Burst, Super, Air Options, Free Cancels and the timer",
          "Draw shapes pixel by pixel, with the same tools and shortcuts as Aseprite",
          "Drag and resize everything in a preview of the whole HUD, and mirror one player's side to the other",
          "Add low health colors, pulsing, damage trails, gradients, notches and segments",
          "Import PNGs you drew for bars, frames and icons",
          "Save as many styles as you want and share them as codes",
        ],
      },
      {
        heading: "Playing with it",
        body: [
          "It only runs on your side, so your opponent doesn't need it to play online. If a custom fighter comes with its own HUD, mine turns off on that side and lets theirs show.",
        ],
      },
    ],
  },
  {
    slug: "gear-hud",
    kind: "mod",
    short: "A Guilty Gear Strive-style HUD and character select mod for YOMI Hustle.",
    title: "Gear HUD",
    tagline:
      "A client-side Guilty Gear HUD and character select overhaul for Your Only Move Is HUSTLE, out on the Steam Workshop.",
    year: 2026,
    role: "Solo",
    status: "Released",
    stack: ["Godot", "GDScript", "Shaders", "Steam Workshop"],
    links: {
      live: "https://steamcommunity.com/sharedfiles/filedetails/?id=3860118776",
      liveLabel: "Get it on the Workshop",
      repo: "https://github.com/lopezey/GearHUD",
    },
    cover: {
      src: "/work/gear-hud.webp",
      alt: "The words GEAR HUD in big pixel letters on Gear HUD's KO screen, with a red YOMI HUSTLE tag. Ninja stands over a knocked-out Cowboy between two diagonal red lines, and the match HUD is blurred behind them.",
      width: 1920,
      height: 1080,
    },
    body: [
      {
        heading: "What it changes",
        body: [
          "I wanted a Guilty Gear Strive-inspired HUD for YOMI Hustle that still felt native to the game's flat pixel art. Everything is purely visual and client-side, so it's safe for online matches and replays.",
        ],
        list: [
          "Strive-style top HUD with translucent health bars, split-color embossed names that flip where the bar drains, spiked circular portraits, a spiked clock with a faded ninja on its face, and segmented Tension bars",
          "Two looks: the game's own pixel style by default, or Guilty Gear Strive's font and art. The two are separate settings, so you can mix them",
          "Three live-switchable character select screens: Strive, GGXX Wheel, and Xrd Rev 2, with collapsible match rules and ultrawide centering",
          "Animated Versus, DUEL 1, and LET'S ROCK! round intro sequence",
          "Full-screen COUNTER! and SLASH! KO moments, Strive and Classic combo counters, frame advantage banner, last move plates, and side callouts",
          "Matching dark-ink and crimson styling for the pause, post-match, replay, and chat menus",
        ],
      },
      {
        heading: "Compatibility and options",
        body: [
          "It works alongside Your Only Select, Character Codex, and modded fighters with custom HUDs. Every section can be toggled or tuned live under Mod Options, including switching combo scaling to replays only.",
        ],
      },
    ],
  },
  {
    slug: "your-only-select",
    kind: "mod",
    short: "A character select screen that shows off the fighter art.",
    title: "Your Only Select",
    tagline:
      "I moved the roster to the middle of the character select screen in Your Only Move Is HUSTLE so you can see both fighters' art.",
    year: 2026,
    role: "Solo",
    status: "Released",
    stack: ["Godot", "GDScript", "Steam Workshop"],
    links: {
      live: "https://steamcommunity.com/sharedfiles/filedetails/?id=3857049783",
      liveLabel: "Get it on the Workshop",
      repo: "https://github.com/lopezey/YourOnlySelect",
    },
    cover: {
      src: "/work/yomi-mods.webp",
      alt: "Your Only Select on the character select screen: Mutant's art fills the left side and Wizard's the right, each named in large pixel letters underneath, with the roster in a narrow column between them below the match settings.",
      width: 1600,
      height: 900,
    },
    body: [
      {
        heading: "What changed",
        body: [
          "I love the new character art banners, but I hated how much of them the character select screen covered up. Your Only Select runs on your side, so your opponent doesn't need it to play online.",
        ],
        list: [
          "The roster moves to a column in the middle, under the match settings, and search still works",
          "Right-click a character to favorite it and pin it to the top",
          "Collapse the match rules and you get twice as many rows of characters",
          "Once you pick, the character's name slides in under their art in your player color",
          "In local matches you can click a fighter's side to undo the pick",
          "Roster columns, portrait opacity and portrait framing are all in Mod Options",
        ],
      },
      {
        heading: "For character mod authors",
        body: [
          "If you make character mods, you can ship your own wordmark and roster portrait by dropping PNGs next to your scene file. If you don't, the mod uses the fighter's name and their normal portrait.",
        ],
      },
    ],
  },
  {
    slug: "character-preload",
    kind: "mod",
    short: "Loads your usual custom fighters in the background.",
    title: "Character Preload",
    tagline:
      "A mod for Your Only Move Is HUSTLE that loads your most-played custom fighters while you're choosing a character.",
    year: 2026,
    role: "Solo",
    status: "Released",
    stack: ["Godot", "GDScript"],
    links: {},
    body: [
      {
        heading: "How it works",
        body: [
          "I made this for players with a lot of custom characters installed. By the time you click on a fighter you play often, they can be ready to go as quickly as a base character. If you pick someone else, your click takes priority over anything loading in the background.",
          "You can set a memory limit in Mod Options. If the game marks a character cache as broken, the mod deletes it the next time you launch.",
        ],
      },
    ],
  },
  {
    slug: "grim-lucius",
    kind: "web",
    short: "A site for the musician Grim Lucius.",
    title: "Grim Lucius",
    tagline:
      "A website I designed and built for the musician Grim Lucius, with his music, videos and releases all in one place.",
    year: 2026,
    role: "Solo: design and build",
    status: "Live",
    // Confirmed from the live build: a single hashed bundle at
    // /assets/index-<hash>.js, which is Vite's output, on Cloudflare Pages.
    stack: ["Vite", "Cloudflare Pages"],
    links: {
      live: "https://farkel-site.pages.dev/",
      liveLabel: "Visit the site",
    },
    cover: {
      src: "/work/grim-lucius.webp",
      alt: "The Grim Lucius homepage: the name set large in a white serif over a dark illustration of a figure in a leather jacket, with a red banner across the top and buttons for Spotify and the discography.",
      width: 1600,
      height: 1000,
    },
    body: [
      {
        heading: "The site",
        body: [
          "I built this site for Grim Lucius around his music and artwork. I wanted everything in one place, and as few clicks as possible between finding an album and listening to it.",
        ],
      },
      {
        heading: "What I built",
        body: [
          "It's one dark page built around his latest release, with the discography, videos and follow links further down the same page.",
        ],
        list: [
          "A discography of five albums that each open up to Apple Music and Spotify links",
          "A section with all his music videos",
          "Streaming links as the main buttons",
          "A skip link and labeled controls, so it works with just a keyboard",
        ],
      },
      {
        heading: "Why it's here",
        body: [
          "Most things on this site I made for myself. This one was built around someone else's work, so the design had to feel like his while still making the music, albums and videos easy to find.",
        ],
      },
    ],
  },
  {
    slug: "folly",
    kind: "game",
    short: "A small real-time strategy prototype you can play in a browser.",
    title: "Folly",
    tagline:
      "A short real-time strategy prototype with two heroes, a freshly generated island, and an opponent that keeps rebuilding what you take from it.",
    year: 2026,
    role: "Solo",
    status: "Prototype",
    stack: ["Godot", "GDScript"],
    links: {
      live: "https://citradox.com/games/folly",
      liveLabel: "Play in browser",
    },
    cover: {
      src: "/work/folly.webp",
      alt: "Folly in play: a small pixel-art hero on a green island, with an ability bar along the bottom.",
      width: 1152,
      height: 648,
    },
    body: [
      {
        heading: "The idea",
        body: [
          "With Folly I wanted to make a real-time strategy game you could play in one short sitting. You control two heroes on an island that's generated fresh each run, and the opponent keeps rebuilding whatever you clear out.",
        ],
      },
      {
        heading: "Where it stands",
        body: [
          "It stayed a prototype. There's enough there to play with, and it still runs in a browser, but I moved on before it became a full game.",
        ],
      },
    ],
  },
  {
    slug: "petchart",
    kind: "web",
    short: "A pet health records app I built with two classmates.",
    title: "PetChart",
    tagline:
      "A pet health-record app for keeping vaccinations, medications, treatments and appointments in one place.",
    year: 2025,
    role: "Team of three: I worked on the frontend and UI",
    status: "Coursework",
    stack: ["Next.js", "TypeScript", "MongoDB", "NextAuth", "Vercel"],
    links: {
      repo: "https://github.com/CSCI4830-UNO/PetChart",
    },
    cover: {
      src: "/work/petchart.webp",
      alt: "The PetChart dashboard: summary counts for pets, vaccinations and medications above cards for a guinea pig and a cat, each showing weight, color and current medication.",
      width: 1263,
      height: 814,
    },
    body: [
      {
        heading: "The project",
        body: [
          "PetChart was a three-person class project for keeping a pet's health information in one place. We built records for vaccinations, medications, treatments and appointments, along with reminders for upcoming care.",
        ],
      },
      {
        heading: "What we built",
        body: [
          "Each pet has its own health record, and reminders go out on a schedule, so nobody has to remember to open the app.",
        ],
        list: [
          "Pet profiles with species, breed, weight, microchip information and medical history",
          "Vaccinations, medications and flea and tick treatments tracked per pet",
          "Appointment scheduling with scheduled, completed, canceled and missed states",
          "Email reminders for upcoming appointments, vaccinations and treatments",
          "Google sign-in through NextAuth",
        ],
      },
      {
        heading: "My part",
        body: [
          "I worked on the frontend and UI, including the dashboard, the record screens, the scheduling screens and how you get between them. A lot of it was figuring out how much to show at once so it didn't look like a medical form.",
        ],
      },
    ],
  },
  {
    slug: "gamification",
    kind: "web",
    short: "A classroom app where finished assignments earn XP.",
    title: "Elementary Gamification App",
    tagline:
      "A classroom app that turns assignments into XP, levels and rewards, with separate student and teacher sides.",
    year: 2026,
    role: "Team of three: I worked on the frontend and UI",
    status: "Coursework",
    stack: [
      "React Native",
      "Expo",
      "TypeScript",
      "Flask",
      "PostgreSQL",
      "SQLAlchemy",
    ],
    links: {},
    cover: {
      src: "/work/gamification.webp",
      alt: "The student profile screen: a baseball avatar over the name Sally Smith, a level card showing level 1 with a progress bar at 90 of 100 XP, a score of 50 and a class ranking of 13, above tabs for Profile, Assignments and Rewards.",
      width: 804,
      height: 1297,
    },
    body: [
      {
        heading: "The project",
        body: [
          "This was a three-person class project built around giving elementary-school assignments a game-like progression system. Completing work earns XP, XP leads to levels, and students can work toward rewards created by their teacher.",
          "Teachers approve finished assignments before any XP is handed out.",
        ],
      },
      {
        heading: "Two sides of the same app",
        body: [
          "The frontend is a React Native app built with Expo and TypeScript, connected to a Flask API backed by PostgreSQL and SQLAlchemy.",
        ],
        list: [
          "Students: assignments, rewards and a profile showing level, XP, score and class rank",
          "Teachers: assignment creation, submission approval, reward management and a class leaderboard",
          "Separate navigation and interfaces for student and teacher accounts",
        ],
      },
      {
        heading: "My part",
        body: [
          "I worked on the frontend and UI. Students and teachers use the same app, but they need very different things from it. Students want to see their assignments and progress, and teachers need the controls behind all that. Most of my work was deciding what each side gets to see.",
        ],
      },
    ],
  },
];

export const projects = allProjects.sort((a, b) => b.year - a.year);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function adjacentProjects(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return {
    prev: i > 0 ? projects[i - 1] : null,
    next: i >= 0 && i < projects.length - 1 ? projects[i + 1] : null,
  };
}
