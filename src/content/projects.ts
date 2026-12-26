import type { Piece } from "@/lib/wall";

/** A screenshot. Files live in public/shots/<slug>/ as lossless webp. */
export type Shot = Piece & {
  caption: string;
  /**
   * Set for a clip, whose `src` is then its first frame. Clips have no sound.
   * `small` is a lighter copy for phones.
   */
  video?: { src: string; small: string };
};

export type ProjectSection = {
  heading: string;
  body: string[];
  /** A plain line, or a few words to skim by followed by the rest. */
  list?: (string | { lead: string; text: string })[];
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
  /** Pictures for the viewer, which takes the place of the cover on the page. */
  shots?: Shot[];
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
    role: "Solo: design, gameplay, networking, server, UI",
    status: "Released",
    stack: ["Godot", "GDScript", "TypeScript", "Cloudflare Workers", "Steam"],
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
    shots: [
      {
        id: "table",
        src: "/shots/cribbage/table.webp",
        caption: "Counting hands",
        alt: "A two-player game of Cribbage! on green felt: four cards fanned at the top, three played cards in the middle and a pegging board on the right.",
        width: 1920,
        height: 1080,
      },
      {
        id: "cut",
        src: "/shots/cribbage/cut.webp",
        caption: "Cut for deal",
        alt: "The whole deck spread face down in one line, with the prompt to choose a card and cut for the deal.",
        width: 1920,
        height: 1080,
      },
      {
        id: "three-player",
        src: "/shots/cribbage/three-player.webp",
        caption: "Three players",
        alt: "A three-player game on a purple table with a curved pegging board, asking the player to pick a card for the crib.",
        width: 1920,
        height: 1080,
      },
      {
        id: "four-player",
        src: "/shots/cribbage/four-player.webp",
        caption: "Four players",
        alt: "A four-player game on a swirling green and orange table, with three opponents along the top and four tracks on the pegging board.",
        width: 1920,
        height: 1080,
      },
      {
        id: "double-skunk",
        src: "/shots/cribbage/double-skunk.webp",
        caption: "Double skunk",
        alt: "The words DOUBLE SKUNK! in green pixel letters over the finished game, with Rematch and Back to Menu buttons.",
        width: 1920,
        height: 1080,
      },
    ],
    body: [
      {
        heading: "Why Cribbage is weird",
        body: [
          "Cribbage is awkward to turn into a video game. Everyone puts cards into a shared crib before the hand starts, then there's pegging, where the running count matters, and then scoring, where the same cards count in a completely different way.",
          "Online play made it a lot harder. With up to four players, everyone's game has to agree on which phase it's in, whose turn it is, what each player can see, and what happens when somebody drags a card where it shouldn't go.",
        ],
      },
      {
        heading: "The server behind it",
        body: [
          "Online play needed something to match people up and keep track of ratings. So I wrote a small server in TypeScript that runs on Cloudflare.",
        ],
        list: [
          {
            lead: "Matchmaking",
            text: "pairs up people who are looking for a game, and ranked looks for someone close to your rating",
          },
          {
            lead: "Ratings",
            text: "after a ranked game, both sides have to report the same winner, so nobody can just claim a win",
          },
          {
            lead: "Rooms",
            text: "hosts the online rooms you make or join, and passes the moves between everyone in them",
          },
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
    slug: "folly",
    kind: "game",
    short: "A strategy game where one war plays out at every zoom level.",
    title: "Folly",
    tagline:
      "A real-time strategy game inspired by LEGO Battles and OpenFront. Zoom in to lead your troops, or zoom out to fight over the whole map.",
    year: 2026,
    role: "Solo",
    status: "In progress",
    stack: ["Godot", "GDScript", "Python"],
    links: {},
    cover: {
      src: "/work/folly.webp",
      alt: "A human town in Folly: a gray stone castle with red roofs beside the sea, with windmills, wheat fields, autumn trees and a gold mine.",
      width: 1280,
      height: 720,
    },
    shots: [
      {
        id: "clip",
        src: "/shots/folly/clip.webp",
        video: {
          src: "/shots/folly/clip.mp4",
          small: "/shots/folly/clip-720.mp4",
        },
        caption: "Ten seconds of Folly",
        alt: "A silent ten-second clip: a human town, a Goblin town, then humans fighting the Undead beside a gold mine as the camera pulls out to a map of the whole war.",
        width: 1920,
        height: 1080,
      },
      {
        id: "town",
        src: "/shots/folly/town.webp",
        caption: "A human town",
        alt: "A human town by the sea: a gray stone castle with red roofs, windmills, wheat fields, autumn trees and a gold mine.",
        width: 1920,
        height: 1080,
      },
      {
        id: "battle",
        src: "/shots/folly/battle.webp",
        caption: "Humans against the Undead",
        alt: "Knights, foot soldiers, archers and a rhino in a red saddlecloth clash with zombies, skeletons and bone siege engines beside a gold mine.",
        width: 1920,
        height: 1080,
      },
      {
        id: "war-map",
        src: "/shots/folly/war-map.webp",
        caption: "The same war, zoomed out",
        alt: "The war map, a painted sheet on a wooden table: blue, pink, yellow, orange, purple and red realms with villages between them and crossed swords over every battle.",
        width: 1920,
        height: 1080,
      },
    ],
    body: [
      {
        heading: "One war, two views",
        body: [
          "Up close, Folly is about building a town, training troops and leading them yourself. Zoom out and the same match turns into a map of borders, with every soldier still on it. You can give orders and place buildings from either view.",
          "In Conquest, land changes hands when soldiers march in and take it. You win by holding most of the map or by being the last realm standing.",
        ],
      },
      {
        heading: "Three races",
        body: [
          "Each one has its own buildings, troops, siege weapon and hero.",
        ],
        list: [
          {
            lead: "Humans",
            text: "knights, archers and a trebuchet",
          },
          {
            lead: "Undead",
            text: "zombies, ghouls and skeletons, raised with souls",
          },
          {
            lead: "Goblins",
            text: "mushroom farms and a lot of bombs",
          },
        ],
      },
      {
        heading: "The pixel art",
        body: [
          "The buildings and troops start out as 3D models that get rendered down to pixel art. That keeps the lighting the same on everything, and lets buildings go up in stages and show damage.",
        ],
      },
      {
        heading: "Where it stands",
        body: [
          "Folly started as a small prototype that I'd put down. I came back to it and rebuilt most of it. It has a short campaign, skirmishes and Conquest now, and I'm still working on it.",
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
          "Tag Asa in a channel, reply to her or DM her, and she remembers what you were talking about. Run /join and she'll hop into the voice call. If you talk over her, she stops and lets you finish.",
        ],
        list: [
          {
            lead: "Voice calls",
            text: "she listens, thinks of a reply and says it in her own voice",
          },
          {
            lead: "Pictures",
            text: "she can look at screenshots, and make images and memes",
          },
          {
            lead: "Looking things up",
            text: "she searches the web when a question needs current info",
          },
          {
            lead: "Fitting in",
            text: "she picks up how the group talks, down to the slang and emoji",
          },
          {
            lead: "Memory",
            text: "she remembers things between sessions, and anyone can check or clear what she knows",
          },
        ],
      },
      {
        heading: "The fun stuff",
        body: ["Some of my favorite things she can do:"],
        list: [
          {
            lead: "Asa Wrapped",
            text: "a recap of the month or year, with top talkers, signature words and a few roast awards",
          },
          {
            lead: "Who Said It?",
            text: "she quotes a real message from the server and everyone guesses who sent it",
          },
          {
            lead: "Server butler",
            text: "she watches my Unraid box, messages me when something changes, and can answer “is plex down?”",
          },
          {
            lead: "Telegram",
            text: "I can text her from my phone, and she remembers it in Discord DMs too",
          },
        ],
      },
      {
        heading: "Running her at home",
        body: [
          "The chat, speech and voice models all run locally: faster-whisper turns speech into text, Ollama writes the reply and Kokoro reads it out. On Windows a small tray app starts and stops everything, and on my Unraid server she's one Docker container.",
          "Leave the models on auto and she picks ones that fit the machine, whether that's a GPU with 12 GB of VRAM or a CPU-only mini PC.",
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
    shots: [
      {
        id: "cover",
        src: "/work/your-only-hud.webp",
        caption: "In a match",
        alt: "A YOMI Hustle match between Ninja and Cowboy with a HUD made in the editor: slanted yellow health bars, blue Burst bars, spiked portrait frames and a spiked timer in the center.",
        width: 1280,
        height: 720,
        originalOnly: true,
      },
      {
        id: "preview",
        src: "/shots/your-only-hud/preview.webp",
        caption: "Moving things in Preview",
        alt: "The preview screen with Player 2's Super meter selected in a green outline, ready to drag, above buttons for mirroring and resetting it.",
        width: 1280,
        height: 720,
        originalOnly: true,
      },
      {
        id: "editor",
        src: "/shots/your-only-hud/editor.webp",
        caption: "Editing the Burst bar",
        alt: "The editor open on the Burst bar: a color picker on the left and shape buttons such as Slanted, Notched and Spiked under a large preview.",
        width: 1280,
        height: 720,
        originalOnly: true,
      },
      {
        id: "advanced",
        src: "/shots/your-only-hud/advanced.webp",
        caption: "Drawing a shape",
        alt: "The drawing screen: a green spiked shape on a pixel canvas, with the finished timer frame shown small on the left.",
        width: 1280,
        height: 720,
        originalOnly: true,
      },
    ],
    body: [
      {
        heading: "What you can change",
        body: [
          "I wanted people to be able to build their own HUD instead of picking from presets. The editor is in the game under Customize > HUD Styles, and it looks like the game's own menus.",
        ],
        list: [
          {
            lead: "Every piece",
            text: "health bars, portraits, names, meters and the timer",
          },
          {
            lead: "Drawing",
            text: "make shapes pixel by pixel, with the same tools and shortcuts as Aseprite",
          },
          {
            lead: "Layout",
            text: "drag and resize in a preview of the whole HUD, then mirror it to the other side",
          },
          {
            lead: "Effects",
            text: "low health colors, pulsing, damage trails, gradients and more",
          },
          {
            lead: "Your own art",
            text: "import PNGs for bars, frames and icons",
          },
          {
            lead: "Sharing",
            text: "save as many styles as you want and share them as codes",
          },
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
    short:
      "A Guilty Gear Strive-style HUD and character select mod for YOMI Hustle.",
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
      modio: "https://mod.io/g/youronlymoveishustle/m/gear-hud",
      repo: "https://github.com/lopezey/GearHUD",
    },
    cover: {
      src: "/work/gear-hud.webp",
      alt: "The words GEAR HUD in big pixel letters on Gear HUD's KO screen, with a red YOMI HUSTLE tag. Ninja stands over a knocked-out Cowboy between two diagonal red lines, and the match HUD is blurred behind them.",
      width: 1920,
      height: 1080,
    },
    shots: [
      {
        id: "versus",
        src: "/shots/gear-hud/versus.webp",
        caption: "Versus intro",
        alt: "The Versus intro, with NINJA and COWBOY in big pixel letters above their quotes and Versus between them.",
        width: 1920,
        height: 1080,
        originalOnly: true,
      },
      {
        id: "duel",
        src: "/shots/gear-hud/duel.webp",
        caption: "Round call",
        alt: "DUEL 1 in big pixel letters with a red number one in front of a dark gear, above the line Are you ready?",
        width: 1920,
        height: 1080,
        originalOnly: true,
      },
      {
        id: "lets-rock",
        src: "/shots/gear-hud/lets-rock.webp",
        caption: "Round intro",
        alt: "LET'S ROCK! in large white pixel letters over a dark gear, with teal and red lightning on either side.",
        width: 1920,
        height: 1080,
        originalOnly: true,
      },
      {
        id: "counter",
        src: "/shots/gear-hud/counter.webp",
        caption: "Counter hit",
        alt: "COUNTER! fills the screen in cream pixel letters with a cut running through them as Ninja hits Cowboy, under the Gear HUD health bars and clock.",
        width: 1920,
        height: 1080,
        originalOnly: true,
      },
      {
        id: "punish",
        src: "/shots/gear-hud/punish.webp",
        caption: "PUNISH! callout",
        alt: "PUNISH! in gold pixel letters under Cowboy's health bar as their slash catches Ninja after a missed punch, with WHIFF on Ninja's side.",
        width: 1920,
        height: 1080,
        originalOnly: true,
      },
      {
        id: "lethal",
        src: "/shots/gear-hud/lethal.webp",
        caption: "LETHAL! warning",
        alt: "Cowboy's health bar turns red and reads LETHAL! while the move preview shows Ninja's next punch knocking them out.",
        width: 1920,
        height: 1080,
        originalOnly: true,
      },
      {
        id: "combo",
        src: "/shots/gear-hud/combo.webp",
        caption: "Combo counter",
        alt: "A big combo counter reading 18 on the left, with 4120 damage under it, while Ninja and Cowboy trade hits.",
        width: 1920,
        height: 1080,
        originalOnly: true,
      },
      {
        id: "slash",
        src: "/shots/gear-hud/slash.webp",
        caption: "Round win",
        alt: "SLASH! in slanted pixel letters splashed with pink paint, next to a red line and the words Player 1 Win running down the side.",
        width: 1920,
        height: 1080,
        originalOnly: true,
      },
      {
        id: "select-strive",
        src: "/shots/gear-hud/select-strive.webp",
        caption: "Character select · Strive",
        alt: "The Strive-style character select, with Ninja and Cowboy on either side, the match rules open between them and a row of fighters below.",
        width: 1920,
        height: 1080,
        originalOnly: true,
      },
      {
        id: "select-ggxx",
        src: "/shots/gear-hud/select-ggxx.webp",
        caption: "Character select · GGXX Wheel",
        alt: "The GGXX-style character select, with fighters arranged around a large wheel that has a green Random button in the middle.",
        width: 1920,
        height: 1080,
        originalOnly: true,
      },
      {
        id: "select-xrd",
        src: "/shots/gear-hud/select-xrd.webp",
        caption: "Character select · Xrd Rev 2",
        alt: "The Xrd-style character select, with fighters in a honeycomb of hexagons and a red Random tile in the middle.",
        width: 1920,
        height: 1080,
        originalOnly: true,
      },
    ],
    body: [
      {
        heading: "What it changes",
        body: [
          "I wanted a Guilty Gear Strive-inspired HUD for YOMI Hustle that still felt native to the game's pixel art. It's purely visual, so it's safe for online matches and replays.",
        ],
        list: [
          {
            lead: "Match HUD",
            text: "new health bars, portraits, clock and Tension bars",
          },
          {
            lead: "LETHAL! warning",
            text: "flashes on the health bar when the move preview ends in a KO",
          },
          {
            lead: "Two looks",
            text: "the game's pixel style or Strive's font and art. Switch everything at once or mix them",
          },
          {
            lead: "Callouts",
            text: "PUNISH, REVERSAL, whiffs, parries and more pop up at the side",
          },
          { lead: "Character select", text: "Strive, GGXX Wheel or Xrd Rev 2" },
          {
            lead: "Big moments",
            text: "Versus, DUEL 1, LET'S ROCK!, SLASH! and a COUNTER! that grows with the hit",
          },
          {
            lead: "Announcer",
            text: "voices the big moments in the Strive look, on the Workshop version",
          },
          {
            lead: "Replays",
            text: "zoom in and freeze on big counters, with a full, short or no intro",
          },
          {
            lead: "Menus",
            text: "pause, replay, post-match and chat all match",
          },
        ],
      },
      {
        heading: "Compatibility and options",
        body: [
          "Works with Your Only Select, Character Codex, Quality Of Life, Ranked Utilities, Lethal Indicator and modded fighters with custom HUDs, and you can pick which fighters keep their own health bar. You can turn each part on or off in Mod Options.",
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
    shots: [
      {
        id: "cover",
        src: "/work/yomi-mods.webp",
        caption: "Your Only Select",
        alt: "Your Only Select on the character select screen: Mutant's art fills the left side and Wizard's the right, each named in large pixel letters underneath, with the roster in a narrow column between them below the match settings.",
        width: 1600,
        height: 900,
        originalOnly: true,
      },
      {
        id: "after",
        src: "/shots/your-only-select/after.webp",
        caption: "With custom characters",
        alt: "Character select with the mod on: Ninja and Wizard fill the two sides, with the roster in a narrow column between them.",
        width: 1280,
        height: 720,
        originalOnly: true,
      },
      {
        id: "before",
        src: "/shots/your-only-select/before.webp",
        caption: "The original screen",
        alt: "The game's own character select for comparison: the roster is one wide strip that runs across both characters' art.",
        width: 1280,
        height: 720,
        originalOnly: true,
      },
    ],
    body: [
      {
        heading: "What changed",
        body: [
          "I love the new character art banners, but I hated how much of them the character select screen covered up. It only runs on your side, so your opponent doesn't need it to play online.",
        ],
        list: [
          {
            lead: "Roster",
            text: "sits in a column in the middle, and search still works",
          },
          {
            lead: "Favorites",
            text: "right-click a character to pin it to the top",
          },
          {
            lead: "More room",
            text: "collapse the match rules to see twice as many rows",
          },
          {
            lead: "Names",
            text: "your pick slides in under its art in your player color",
          },
          {
            lead: "Undo",
            text: "in local matches, click a fighter's side to pick again",
          },
          {
            lead: "Options",
            text: "set the columns, portrait opacity and framing in Mod Options",
          },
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
    links: {
      live: "https://github.com/lopezey/CharacterPreload/releases/latest",
      liveLabel: "Download",
      repo: "https://github.com/lopezey/CharacterPreload",
    },
    cover: {
      src: "/work/character-preload.webp",
      alt: "The words Character Preload in large pixel letters, with the last two letters still dark like an unfinished loading bar. Below them stand five fighters: three in full color, one half filled in and one still a dark silhouette.",
      width: 1920,
      height: 1080,
    },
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
    shots: [
      {
        id: "home",
        src: "/shots/grim-lucius/home.webp",
        caption: "Home",
        alt: "The Grim Lucius homepage: the name in a large white serif over a dark portrait, with the new album and listening buttons below.",
        width: 1600,
        height: 900,
      },
      {
        id: "discography",
        src: "/shots/grim-lucius/discography.webp",
        caption: "Discography",
        alt: "The discography section, with the newest album opened to show its cover, release date and listening links.",
        width: 1600,
        height: 900,
      },
      {
        id: "videos",
        src: "/shots/grim-lucius/videos.webp",
        caption: "Videos",
        alt: "The videos section, with a large black and white still and a play button.",
        width: 1600,
        height: 900,
      },
      {
        id: "follow",
        src: "/shots/grim-lucius/follow.webp",
        caption: "Listen and follow",
        alt: "A list of large links to Spotify, Apple Music, YouTube, Instagram, TikTok and X.",
        width: 1600,
        height: 900,
      },
    ],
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
          "It's one dark page built around his latest release, with everything else further down.",
        ],
        list: [
          {
            lead: "Discography",
            text: "six albums that each open up to Apple Music and Spotify links",
          },
          { lead: "Videos", text: "his music videos in one section" },
          { lead: "Listening", text: "streaming links are the main buttons" },
          {
            lead: "Accessibility",
            text: "a skip link and labeled controls, so it works with just a keyboard",
          },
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
    slug: "petchart",
    kind: "web",
    short: "A pet health records app I built with two classmates.",
    title: "PetChart",
    tagline:
      "A pet health-record app for keeping vaccinations, medications, treatments and appointments in one place.",
    year: 2025,
    role: "Team of three: I worked on the UI and some of the server",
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
    shots: [
      {
        id: "cover",
        src: "/work/petchart.webp",
        caption: "Dashboard",
        alt: "The PetChart dashboard: summary counts for pets, vaccinations and medications above cards for a guinea pig and a cat, each showing weight, color and current medication.",
        width: 1263,
        height: 814,
        originalOnly: true,
      },
      {
        id: "appointments",
        src: "/shots/petchart/appointments.webp",
        caption: "Appointments",
        alt: "The appointments page listing a checkup for the guinea pig and an annual checkup for the cat.",
        width: 1722,
        height: 1105,
      },
      {
        id: "schedule",
        src: "/shots/petchart/schedule.webp",
        caption: "Booking a visit",
        alt: "The form for booking an appointment: pet, date, time, clinic and reason, with a preview on the right.",
        width: 1889,
        height: 1197,
      },
    ],
    body: [
      {
        heading: "The project",
        body: [
          "PetChart was a class project I built with two classmates. Each pet gets its own health record, and reminders go out on a schedule, so nobody has to remember to open the app.",
        ],
      },
      {
        heading: "What we built",
        body: ["Everyone signs in with Google and sees their own pets."],
        list: [
          {
            lead: "Pet profiles",
            text: "species, breed, weight, microchip and medical history",
          },
          {
            lead: "Health records",
            text: "vaccinations, medications, and flea and tick treatments",
          },
          {
            lead: "Appointments",
            text: "book visits and see which were completed, canceled or missed",
          },
          {
            lead: "Reminders",
            text: "emails for upcoming appointments, vaccinations and treatments",
          },
        ],
      },
      {
        heading: "My part",
        body: [
          "I worked on the frontend and UI, including the dashboard, the record screens, the scheduling screens and how you get between them. A lot of it was figuring out how much to show at once so it didn't look like a medical form.",
          "I also wrote the photo uploads and the reminder emails for appointments, vaccinations and treatments.",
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
    role: "Team of three: I worked on the UI and some of the server",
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
          "This was a class project I built with two classmates to make elementary school assignments feel more like a game. Finishing work earns XP, XP leads to levels, and students save up for rewards from their teacher. Teachers approve the work before any XP is handed out.",
        ],
      },
      {
        heading: "Two sides of the same app",
        body: [
          "Students and teachers sign in to the same app, but each gets their own screens.",
        ],
        list: [
          {
            lead: "Students",
            text: "see their assignments, rewards, level, XP and class rank",
          },
          {
            lead: "Teachers",
            text: "create assignments, approve work, manage rewards and check the leaderboard",
          },
        ],
      },
      {
        heading: "My part",
        body: [
          "I worked on the frontend and UI. Students want to see their assignments and progress, and teachers need the controls behind all that. Most of my work was deciding what each side gets to see.",
          "I also wrote parts of the Flask server: turning in and approving assignments, the leaderboard, and redeeming rewards.",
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
