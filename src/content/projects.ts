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
  cover: { src: string; alt: string; width: number; height: number };
  featured: boolean;
  body: ProjectSection[];
};

/**
 * Covers live in public/work/ as webp. The Cribbage and Folly shots came from
 * citradox.com; the Grim Lucius one is a headless capture of the live site,
 * since that project is the site itself rather than anything shown on it.
 *
 * Facts here (platforms, AI difficulties, player counts, feature list) come
 * from citradox.com. The implementation detail in the tradeoffs sections is
 * inference and needs your review before this goes public.
 */
export const projects: Project[] = [
  {
    slug: "cribbage",
    title: "Cribbage!",
    tagline:
      "A modern take on the classic card game, with four AI difficulties and online play for up to four. Out now on Steam.",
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
      alt: "The Cribbage! store art: four spade cards fanned above the pixel wordmark, with coloured pegs, on green felt.",
      width: 920,
      height: 430,
    },
    featured: true,
    body: [
      {
        heading: "The problem",
        body: [
          "Cribbage has an unusual shape for a digital card game. There is a shared crib that both sides contribute to before anyone knows whose it is, a play phase where the running count matters, and a counting phase where the same cards get scored again under different rules. Each phase has its own legal moves and its own idea of whose turn it is.",
          "Doing that online, for up to four people at once, means every client has to agree on all of it continuously while players are dragging cards around.",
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
          "Hands were scoring wrong, so I went through the scoring code. Repeatedly. It was never the scoring code. Once that finally sank in, the actual cause was somewhere else entirely and the fix was small.",
          "The lesson was not about cribbage. It was that I had decided where the bug lived before I had evidence, and then spent a long time confirming that decision instead of testing it.",
        ],
      },
      {
        heading: "Where it stands",
        body: [
          "Released and out in the world, which means the interesting problems now come from watching people play it rather than from imagining how they might.",
        ],
      },
    ],
  },
  {
    slug: "grim-lucius",
    title: "Grim Lucius",
    tagline:
      "An artist site for a musician with five albums out: discography, videos, and every release one click from Spotify or Apple Music.",
    year: 2026,
    role: "Solo: design and build",
    status: "Live",
    // TODO(eder): confirm the stack. The build output looks like Vite and it is
    // served from Cloudflare Pages, but correct this if it is wrong.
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
    featured: true,
    body: [
      {
        heading: "The problem",
        body: [
          "A musician with five albums has one job for their site: get someone from landing on it to pressing play somewhere else, without making them hunt. Every extra click between the homepage and a streaming service is a person lost.",
        ],
      },
      {
        heading: "What I built",
        body: [
          "A single dark editorial page built around the current release, with everything else reachable by anchor rather than by navigation.",
        ],
        list: [
          "Discography as an accordion: five albums, each expanding to Apple Music and Spotify links",
          "A video section pulling the music videos into one place",
          "Streaming as the primary call to action, repeated where it earns its place",
          "Skip link and labelled controls, so it works without a mouse",
        ],
      },
      {
        heading: "Why it is here",
        body: [
          "Most of what I build is a game engine problem. This one was a web problem: type, hierarchy, and getting out of the way of a decision the visitor had already made.",
        ],
      },
    ],
  },
  {
    slug: "folly",
    title: "Folly",
    tagline:
      "A bite-sized real-time strategy prototype: two heroes, one procedurally generated island, and an AI that builds back.",
    year: 2026,
    role: "Solo",
    status: "Prototype, playable in browser",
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
    featured: true,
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
          "A prototype rather than a release. It runs in a browser, which makes it cheap to put in front of someone and watch what they do in the first minute.",
        ],
      },
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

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
