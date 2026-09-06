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
      "The classic card game with four AI difficulties and online play for up to four. Out now on Steam.",
    year: 2026,
    role: "Solo — design, gameplay, networking, UI",
    status: "Released",
    stack: ["Godot", "GDScript", "Steam"],
    links: {
      live: "https://store.steampowered.com/app/4984120/",
      liveLabel: "Get it on Steam",
    },
    cover: {
      src: "/work/cribbage.webp",
      alt: "The Cribbage! store art: four spade cards fanned above the pixel wordmark, with coloured pegs, on green felt.",
      width: 920,
      height: 430,
    },
    body: [
      {
        heading: "The problem",
        body: [
          "Cribbage has an awkward shape for a digital card game. There is a shared crib both sides contribute to before anyone knows whose it is, a play phase where the running count matters, and a counting phase where the same cards are scored again under different rules. Each phase has its own legal moves and its own idea of whose turn it is.",
          "Doing that online, for up to four people at once, means every client has to agree on all of it continuously — while players are dragging cards around.",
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
        heading: "The bug that was not where I thought it was",
        body: [
          "Hands were scoring wrong, so I read the scoring code. Repeatedly. It was never the scoring code. Once that finally landed, the real cause turned out to be somewhere else entirely and the fix was small.",
          "The lesson wasn't about cribbage. I had decided where the bug lived before I had any evidence, then spent days confirming that decision instead of testing it.",
        ],
      },
      {
        heading: "Where it stands",
        body: [
          "Released. Which means the interesting problems now come from watching people play it, rather than from imagining how they might.",
        ],
      },
    ],
  },
  {
    slug: "grim-lucius",
    title: "Grim Lucius",
    tagline:
      "An artist site for a musician with five albums out — discography, videos, and every release one click from Spotify or Apple Music.",
    year: 2026,
    role: "Solo — design and build",
    status: "Live",
    // TODO(eder): confirm the stack. The build output looked like Vite and it
    // is served from Cloudflare Pages, but correct this if it's wrong.
    stack: ["Vite", "Cloudflare Pages"],
    links: {
      live: "https://farkel-site.pages.dev/",
      liveLabel: "Visit the site",
    },
    cover: {
      src: "/work/grim-lucius.webp",
      alt: "The Grim Lucius homepage: a large serif wordmark over a dark illustration, with links to Spotify and the discography.",
      width: 1600,
      height: 1000,
    },
    body: [
      {
        heading: "The problem",
        body: [
          "A musician with five albums has exactly one job for their site: get someone from landing on it to pressing play somewhere else, without making them hunt. Every extra click between the homepage and a streaming service is a person lost.",
        ],
      },
      {
        heading: "What I built",
        body: [
          "A single dark editorial page built around the current release, with everything else reachable by anchor rather than by navigation.",
        ],
        list: [
          "Discography as an accordion — five albums, each expanding to Apple Music and Spotify",
          "A video section collecting the music videos in one place",
          "Streaming as the primary call to action, repeated only where it earns its place",
          "Skip link and labelled controls, so it works without a mouse",
        ],
      },
      {
        heading: "Why it's here",
        body: [
          "Most of what I build is an engine problem. This one was a web problem: type, hierarchy, and getting out of the way of a decision the visitor had already made.",
        ],
      },
    ],
  },
  {
    slug: "folly",
    title: "Folly",
    tagline:
      "A bite-sized real-time strategy prototype — two heroes, one procedurally generated island, and an AI that builds back.",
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
          "Most real-time strategy asks for a long attention span. Folly compresses it: two heroes, one island generated fresh each run, and an opponent that rebuilds what you take from it rather than sitting still once beaten.",
        ],
      },
      {
        heading: "Where it stands",
        body: [
          "A prototype, not a release. It runs in a browser, which makes it cheap to put in front of someone and watch what they do in the first minute.",
        ],
      },
    ],
  },
  {
    slug: "petchart",
    title: "PetChart",
    tagline:
      "A health record for pets — vaccinations, medications, flea and tick treatments and vet appointments in one place, with reminder emails that arrive before the date rather than after it.",
    year: 2025,
    role: "Team of three — I worked on the frontend and UI",
    status: "Coursework",
    stack: ["Next.js", "TypeScript", "MongoDB", "NextAuth", "Vercel"],
    links: {
      repo: "https://github.com/CSCI4830-UNO/PetChart",
    },
    cover: {
      src: "/work/petchart.webp",
      alt: "The PetChart dashboard: summary counts for pets, vaccinations and medications above cards for a guinea pig and a cat, each showing weight, colour and current medication.",
      width: 1263,
      height: 814,
    },
    body: [
      {
        heading: "The problem",
        body: [
          "Pet paperwork lives in a folder, a text thread, and whatever the vet handed you on the way out. The thing that actually matters is a date in the future — a booster due, a treatment lapsing, an appointment next Tuesday — and that is exactly the part a folder is worst at.",
        ],
      },
      {
        heading: "What we built",
        body: [
          "A record for each pet, and a reminder system built on scheduled jobs rather than on anyone remembering to open the app.",
        ],
        list: [
          "Pets with species, breed, weight, microchip and a full medical history",
          "Vaccinations, medications and flea and tick treatments tracked per pet",
          "Appointment scheduling with status — scheduled, completed, cancelled, missed",
          "Reminder emails sent twice a day by scheduled jobs, for appointments, vaccinations and treatments",
          "Sign-in with Google, so there is no password to hold onto",
        ],
      },
      {
        heading: "My part",
        body: [
          "I worked on the frontend: the dashboard, the record and scheduling screens, and the shape of the flow between them. Most of the interesting decisions were about how much medical detail belongs on a card before it stops being scannable.",
        ],
      },
    ],
  },
  {
    slug: "gamification",
    title: "Elementary Gamification App",
    tagline:
      "An iPad app that turns elementary homework into experience points, levels and a rewards store the teacher controls.",
    year: 2026,
    role: "Team of three — I worked on the frontend and UI",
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
          "Homework has no feedback loop worth caring about at eight years old. The app adds one: finishing work earns experience, experience earns levels, and levels earn things a child actually wants — an avatar, a reward the teacher has put up for trade.",
          "The part that keeps it honest is that the teacher approves completions. Points are awarded by a person, not by a checkbox the student ticks themselves.",
        ],
      },
      {
        heading: "How it is built",
        body: [
          "Two halves. A React Native app built with Expo, split into separate student and teacher flows, and a Python Flask API over PostgreSQL through SQLAlchemy.",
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
          "I worked on the frontend — the student and teacher screens, the tab structure that keeps the two roles apart, and the profile and leaderboard pages. The two roles are genuinely separate apps behind one login: a student never sees the approval queue, and a teacher never sees a rewards store they can spend from.",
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
