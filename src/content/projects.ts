export type ProjectSection = {
  heading: string;
  body: string[];
  list?: string[];
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  year: number;
  role: string;
  status: string;
  stack: string[];
  links: { live?: string; liveLabel?: string; repo?: string };
  /**
   * Optional. Without one the card falls back to a typographic treatment —
   * better than a placeholder, and it means a project can ship before a
   * screenshot exists.
   */
  cover?: { src: string; alt: string; width: number; height: number };
  body: ProjectSection[];
};

/** Covers live in public/work/ as webp. */
export const projects: Project[] = [
  {
    slug: "cribbage",
    title: "Cribbage!",
    tagline:
      "The classic card game with four AI difficulties and online play for up to four people. It is out now on Steam.",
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
          "Cribbage has an awkward shape for a digital card game. There is a shared crib everyone contributes to before the hand begins, a pegging phase where the running count matters, and then a scoring phase where the same cards mean something different again.",
          "Putting that online made the rules only half the problem. Up to four players have to agree on which phase the game is in, whose turn it is, what each player is allowed to see, and what happens when somebody drags a card somewhere it should not go.",
        ],
      },
      {
        heading: "What shipped",
        body: ["It runs on Windows, macOS, Linux and SteamOS."],
        list: [
          "Four AI difficulties for solo play",
          "Online play with up to three friends",
          "A real pegging board, with somewhere to actually put the pegs",
          "Scoring that counts a hand the way a person at a kitchen table would",
          "Customization earned by playing rather than bought",
        ],
      },
      {
        heading: "Where it stands",
        body: [
          "Cribbage! is out on Steam and, for once, I can call one of my games finished. I still come back when something needs fixing, but most of my time has moved on to whatever I am making next.",
        ],
      },
    ],
  },
  {
    slug: "party-motion",
    title: "Party Motion",
    tagline:
      "A party game built for the web, with a relay server I wrote to let two people play together in one run.",
    year: 2026,
    role: "Team of three: I worked on the gameplay and multiplayer relay",
    status: "In progress",
    stack: ["Godot", "GDScript", "Cloudflare Workers", "TypeScript"],
    links: {},
    cover: {
      src: "/work/party-motion.webp",
      alt: "",
      width: 1152,
      height: 648,
    },
    body: [
      {
        heading: "The idea",
        body: [
          "",
        ],
      },
      {
        heading: "A run",
        body: [
          "",
        ],
        list: [
          "",
        ],
      },
      {
        heading: "Two people in one run",
        body: [
          "",
          "",
        ],
      },
      {
        heading: "Where it stands",
        body: [
          "",
        ],
      },
    ],
  },
  {
    slug: "shapes",
    title: "Shapes",
    tagline:
      "A twin-stick roguelike where you are a polygon and the number of sides you have is your health. Solo, or two people in one run over a relay I wrote.",
    year: 2026,
    role: "Solo",
    status: "In progress",
    stack: ["Godot", "GDScript", "Cloudflare Workers", "TypeScript"],
    links: {},
    cover: {
      src: "/work/shapes.webp",
      alt: "Shapes in play: a white triangle and a hexagon outlined on a dim blue arena floor, with the player's sides, armor, damage and speed listed in the top left and a minimap top right.",
      width: 1152,
      height: 648,
    },
    body: [
      {
        heading: "The idea",
        body: [
          "You play a polygon, and the side count is the character sheet. A triangle is fast, fragile, and hits for very little. A decagon has more than three times the health and damage, moves slower, and is a much larger target. Every combat stat in the game is derived from that one number, so growing a side is the main reward in a run and it is never free.",
        ],
      },
      {
        heading: "A run",
        body: [
          "Ten stages, each one a grid of arenas joined by corridors and generated fresh. The layout is built by a random walk across grid neighbors, so the walk is its own spanning tree and every arena is reachable by construction rather than by a check afterward.",
        ],
        list: [
          "Five rooms before the boss, drawn from combat, treasure, shop and challenge",
          "One weapon, one ability, one set of armor, with no backpack: picking something up swaps it and drops the old one at your feet",
          "Passive items stack, and proc chances stack hyperbolically, so no number of copies ever reaches certainty",
          "Elite prefixes bolted onto ordinary enemies, armored through to splitting, always visibly marked",
          "Ten biomes told apart by the color and reach of their light rather than by their floor tiles",
        ],
      },
      {
        heading: "Two people in one run",
        body: [
          "Co-op can run through Steam or through a WebSocket relay I wrote for Cloudflare Workers. Both feed into the same multiplayer layer, so the game does not need a separate set of rules depending on how the two players connected.",
          "The host owns the world: enemies, damage, rooms and floor progression all come from there, while each player owns their own movement. Joining late, changing floors, losing a connection and leaving a run all turned out to matter just as much as getting two polygons to move around on the same screen.",
        ],
      },
      {
        heading: "Where it stands",
        body: [
          "This is what I am working on now, and nothing is public yet. The parts that are pure arithmetic run headless under unit tests: stat derivation, armor layers, the item table, and the floor layout.",
        ],
      },
    ],
  },
  {
    slug: "grim-lucius",
    title: "Grim Lucius",
    tagline:
      "A website I designed and built for musician Grim Lucius, bringing his music, videos and releases together in one place.",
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
          "I designed and built this site for Grim Lucius around his music and artwork. The goal was to keep everything in one place without putting much between someone finding an album and actually listening to it.",
        ],
      },
      {
        heading: "What I built",
        body: [
          "A single dark editorial page built around the current release, with the discography, the videos and the follow links all one anchor away on the same page.",
        ],
        list: [
          "Discography as an accordion: five albums, each expanding to Apple Music and Spotify",
          "A video section collecting the music videos in one place",
          "Streaming as the primary call to action, repeated only where it is useful",
          "Skip link and labeled controls, so it works without a mouse",
        ],
      },
      {
        heading: "Why it's here",
        body: [
          "Most of the things on this site are projects I made for myself. This one was different because I was building around somebody else's work. The design needed to feel like it belonged to Grim Lucius, while still making the music, albums and videos easy to find.",
        ],
      },
    ],
  },
  {
    slug: "folly",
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
          "Folly was an attempt to make a real-time strategy game that could be played in a short sitting. You control two heroes on an island that is generated fresh each run, while the opponent keeps rebuilding instead of staying defeated once you clear an area.",
        ],
      },
      {
        heading: "Where it stands",
        body: [
          "It stayed a prototype. There is enough there to play with, and it still runs in a browser, but I moved on before it became a full game.",
        ],
      },
    ],
  },
  {
    slug: "petchart",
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
          "Each pet has its own health record, and scheduled jobs handle reminders without requiring someone to remember to open the app.",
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
          "I worked on the frontend and UI, including the dashboard, record screens, scheduling screens and the flow between them. A lot of that work came down to deciding how much information should be visible at once without making the interface feel like a medical form.",
        ],
      },
    ],
  },
  {
    slug: "gamification",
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
          "Teachers approve completed assignments before the XP is awarded, so the progression system still sits on top of an actual classroom workflow.",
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
          "I worked on the frontend and UI. The student and teacher sides share the same application, but they do not really behave like the same application. Students need to see their work and progression; teachers need the controls behind it. Most of my work was figuring out where that boundary should be and keeping each side focused on what that person actually needs.",
        ],
      },
    ],
  },
].sort((a, b) => b.year - a.year);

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
