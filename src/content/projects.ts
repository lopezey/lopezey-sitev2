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

/**
 * Covers live in public/work/ as webp.
 *
 * TODO(eder): the hard facts here (platforms, AI difficulties, player counts,
 * feature lists, links) come from citradox.com and are safe. The narrative
 * sections are drafted in your voice from what the old site said — read them
 * before this is public, especially anything describing how something was
 * built or why. Two specifics I could not verify are flagged inline.
 */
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
        heading: "The problem",
        body: [
          "Cribbage has an awkward shape for a digital card game. There is a shared crib both sides contribute to before anyone knows whose it is, a play phase where the running count matters, and a counting phase where the same cards are scored again under different rules. Each phase has its own legal moves and its own idea of whose turn it is.",
          "Doing that online, for up to four people at once, means every client has to agree on all of it continuously, while players are dragging cards around.",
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
        heading: "A bug that was not where I thought it was",
        body: [
          "Hands were scoring wrong, so I read the scoring code, and I kept reading it because I was certain that was where the problem had to be. It was not there. Once I accepted that, the real cause turned out to be somewhere else entirely and the fix was small.",
          "What went wrong was not really about cribbage. I decided where the bug lived before I had any evidence, and then spent several days confirming that decision instead of testing it. Since I was only ever looking in one place, the information that would have corrected me was never going to turn up.",
        ],
      },
      {
        heading: "Where it stands",
        body: [
          "It is released, which changes where the interesting problems come from. They now come from watching how people actually play it, rather than from imagining how they might.",
        ],
      },
    ],
  },
  {
    slug: "shapes",
    title: "Shapes",
    tagline:
      "A twin-stick roguelike where you are a polygon and the number of sides you have is the whole character sheet. Solo, or two people in one run over a relay I wrote.",
    year: 2026,
    role: "Solo",
    status: "In progress",
    stack: ["Godot", "GDScript", "Cloudflare Workers", "TypeScript"],
    links: {},
    cover: {
      src: "/work/shapes.webp",
      alt: "Shapes in play: a white triangle and a hexagon outlined on a dim blue arena floor, with the player's sides, armour, damage and speed listed in the top left and a minimap top right.",
      width: 1152,
      height: 648,
    },
    body: [
      {
        heading: "The idea",
        body: [
          "You play a polygon, and the side count is the character sheet. A triangle is fast, fragile, and hits for very little. A decagon has more than three times the health and damage, moves slower, and is a much larger target. Every combat stat in the game is derived from that one number, so growing a side is the main reward in a run and it is never free.",
          "Armour follows the same rule instead of being a flat number. A tier of armour is a number of layers, and each layer absorbs one hit per side, so the same green armour is six hits on a triangle and twenty on a decagon. Growing sides makes everything you are already carrying worth more.",
        ],
      },
      {
        heading: "A run",
        body: [
          "Three floors, each one a grid of arenas joined by corridors and generated fresh. The layout is built by a random walk across grid neighbours, so the walk is its own spanning tree and every arena is reachable by construction rather than by a check afterwards.",
        ],
        list: [
          "Five rooms before the boss, drawn from combat, treasure, shop and challenge",
          "One weapon, one ability, one set of armour, with no backpack: picking something up swaps it and drops the old one at your feet",
          "Passive items stack, and proc chances stack hyperbolically, so no number of copies ever reaches certainty",
          "Elite prefixes bolted onto ordinary enemies, armoured through to splitting, always visibly marked",
          "Three biomes told apart by the colour and reach of their light rather than by their floor tiles",
        ],
      },
      {
        heading: "Two people in one run",
        body: [
          "Co-op runs over a WebSocket relay I wrote as a Cloudflare Worker. Each room is a Durable Object holding a handful of sockets and forwarding frames between them without understanding any of them, which costs nothing to keep alive and leaves every rule in the game where it is already tested.",
          "The host simulates the world and guests simulate only their own body. That is the least code that could work, since everything already written assumed one machine owned the floor. It costs a guest one round trip of lag, and the alternative was rewriting every system to stop caring who owns it.",
        ],
      },
      {
        heading: "Where it stands",
        body: [
          "This is what I am working on now, and nothing is public yet. The parts that are pure arithmetic run headless under unit tests: stat derivation, armour layers, the item table, and the floor layout. That last one is there because whether you can actually reach every arena is the kind of bug that is miserable to find by playing.",
        ],
      },
    ],
  },
  {
    slug: "grim-lucius",
    title: "Grim Lucius",
    tagline:
      "An artist site for a musician with five albums out, where the discography, the videos and every release are one click away from Spotify or Apple Music.",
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
        heading: "The problem",
        body: [
          "A site for a musician with five albums really has one job, which is to move someone from landing on the page to pressing play somewhere else without making them hunt for it. Every extra click between the homepage and a streaming service is another chance for that person to leave.",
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
          "Most of what I build is an engine problem, where the difficulty is in the simulation. This one was a problem of type and hierarchy instead. The visitor has usually already decided what they want before they arrive, so the work was in getting out of their way rather than in persuading them.",
        ],
      },
    ],
  },
  {
    slug: "folly",
    title: "Folly",
    tagline:
      "A short real-time strategy prototype with two heroes, an island that is generated fresh each run, and an opponent that rebuilds what you take from it.",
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
          "Most real-time strategy asks for a long attention span, because a match takes a long time to resolve. Folly compresses that into a short run with two heroes and one island that is generated fresh each time. The opponent rebuilds what you take from it rather than sitting still once it has been beaten, so the pressure does not stop when you win a fight.",
        ],
      },
      {
        heading: "Where it stands",
        body: [
          "It is still a prototype rather than a release. It runs in a browser, which makes it cheap to put in front of someone and watch what they do in the first minute.",
        ],
      },
    ],
  },
  {
    slug: "petchart",
    title: "PetChart",
    tagline:
      "A health record for pets that keeps vaccinations, medications, flea and tick treatments and vet appointments in one place, and sends reminder emails before the date rather than after it.",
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
        heading: "The problem",
        body: [
          "Pet paperwork ends up spread across a folder, a text thread, and whatever the vet handed you on the way out. The part that actually matters is a date in the future, such as a booster coming due or a treatment about to lapse, and that is the part a folder is worst at, because a folder can only tell you what has already happened.",
        ],
      },
      {
        heading: "What we built",
        body: [
          "We built a record for each pet and a reminder system that runs on scheduled jobs, so the reminders do not depend on anyone remembering to open the app.",
        ],
        list: [
          "Pets with species, breed, weight, microchip and a full medical history",
          "Vaccinations, medications and flea and tick treatments tracked per pet",
          "Appointment scheduling with status: scheduled, completed, canceled, missed",
          "Reminder emails sent twice a day by scheduled jobs, for appointments, vaccinations and treatments",
          "Sign-in with Google, so there is no password to hold onto",
        ],
      },
      {
        heading: "My part",
        body: [
          "I worked on the frontend, which covered the dashboard, the record and scheduling screens, and the flow between them. Most of the decisions there were about how much medical detail belongs on a card, since a card stops being scannable once it holds enough to be complete.",
        ],
      },
    ],
  },
  {
    slug: "gamification",
    title: "Elementary Gamification App",
    tagline:
      "An iPad app that turns elementary homework into experience points and levels, with a rewards store that the teacher controls.",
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
        heading: "The idea",
        body: [
          "Homework has no feedback loop worth caring about when you are eight years old, because the result arrives days later and means very little by the time it does. The app adds one, so that finishing work earns experience, experience earns levels, and levels earn things a child actually wants, such as an avatar or a reward the teacher has put up for trade.",
          "What keeps it honest is that the teacher approves completions, so points are awarded by a person rather than by a checkbox the student ticks themselves.",
        ],
      },
      {
        heading: "How it is built",
        body: [
          "It is built in two halves. The first is a React Native app made with Expo, split into separate student and teacher flows, and the second is a Python Flask API sitting over PostgreSQL through SQLAlchemy.",
        ],
        list: [
          "Students: assignments, a rewards store, and a profile showing level, XP progress, score and class rank",
          "Teachers: create assignments, review and approve submissions, manage rewards, and see the class leaderboard",
          "Built for iPad and iPhone, with touch handling done for the classroom rather than the desktop",
        ],
      },
      {
        heading: "My part",
        body: [
          "I worked on the frontend, which covered the student and teacher screens, the tab structure that keeps the two roles apart, and the profile and leaderboard pages. The two roles behave like separate apps behind one login, since a student never sees the approval queue and a teacher never sees a rewards store they can spend from.",
        ],
      },
    ],
  },
];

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
