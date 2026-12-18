export type TerminalOutputTone = "default" | "muted" | "accent" | "error";

export interface TerminalLine {
  text: string;
  tone?: TerminalOutputTone;
}

export interface TerminalContext {
  projects: { slug: string; title: string }[];
  drawingsCount: number;
  photosCount: number;
  logEntries: { date: string; project: string; note: string }[];
  history: string[];
  currentTheme: "light" | "dark";
}

export interface TerminalResult {
  lines: TerminalLine[];
  clear?: boolean;
  navigateTo?: string;
  setTheme?: "light" | "dark";
}

export const TERMINAL_COMMANDS = [
  "help",
  "ls",
  "cat",
  "open",
  "cd",
  "theme",
  "whoami",
  "pwd",
  "date",
  "echo",
  "history",
  "neofetch",
  "clear",
  "asabot",
  "cribbage",
  "yomi",
  "sl",
  "sudo",
] as const;

const ROUTE_ALIASES: Record<string, string> = {
  home: "/",
  "~": "/",
  "/": "/",
  work: "/work/",
  projects: "/work/",
  art: "/art/",
  drawings: "/art/",
  photos: "/photos/",
  photographs: "/photos/",
};

function resolveRoute(
  target: string,
  projects: { slug: string; title: string }[],
): string | null {
  const normalized = target.trim().toLowerCase().replace(/^\/+|\/+$/g, "");
  if (!normalized && target.trim() === "/") return "/";
  if (target.trim() === "~") return "/";
  if (ROUTE_ALIASES[normalized]) return ROUTE_ALIASES[normalized];

  const cleanSlug = normalized.replace(/^work\//, "");
  const match = projects.find(
    (p) =>
      p.slug.toLowerCase() === cleanSlug ||
      p.title.toLowerCase() === normalized,
  );
  return match ? `/work/${match.slug}/` : null;
}

/** Suggests a completion for the current terminal input, if unique or partial. */
export function autocompleteTerminal(
  raw: string,
  projects: { slug: string }[],
): string | null {
  const trimmedStart = raw.trimStart();
  if (!trimmedStart) return null;

  const parts = trimmedStart.split(/\s+/);
  if (parts.length === 1 && !raw.endsWith(" ")) {
    const prefix = parts[0].toLowerCase();
    const match = TERMINAL_COMMANDS.find((c) => c.startsWith(prefix));
    return match ? `${match} ` : null;
  }

  const cmd = parts[0].toLowerCase();
  const arg = (parts[1] ?? "").toLowerCase();

  if (cmd === "cat") {
    const files = ["about.txt", "log.md", ".secret"];
    const match = files.find((f) => f.startsWith(arg));
    return match ? `cat ${match}` : null;
  }

  if (cmd === "open" || cmd === "cd") {
    const targets = ["work", "art", "photos", ...projects.map((p) => p.slug)];
    const match = targets.find((t) => t.startsWith(arg));
    return match ? `${cmd} ${match}` : null;
  }

  if (cmd === "theme") {
    const modes = ["light", "dark", "toggle"];
    const match = modes.find((m) => m.startsWith(arg));
    return match ? `theme ${match}` : null;
  }

  return null;
}

/** Executes one terminal command line and returns output lines and side effects. */
export function runTerminalCommand(
  raw: string,
  ctx: TerminalContext,
): TerminalResult {
  const trimmed = raw.trim();
  if (!trimmed) return { lines: [] };

  const lower = trimmed.toLowerCase();
  const [cmdRaw, ...rest] = trimmed.split(/\s+/);
  const cmd = cmdRaw.toLowerCase();
  const arg = rest.join(" ");
  const argLower = arg.toLowerCase();

  if (cmd === "clear" || cmd === "cls") {
    return { lines: [], clear: true };
  }

  if (cmd === "help" || cmd === "?") {
    return {
      lines: [
        { text: "available commands:", tone: "accent" },
        { text: "  ls [-a]              list files & rooms" },
        { text: "  cat <file>           read about.txt, log.md, .secret" },
        { text: "  open <room|slug>     jump to work, art, photos, or a project" },
        { text: "  theme [light|dark]   switch site color theme" },
        { text: "  whoami / pwd / date  session info" },
        { text: "  echo <text>          print text" },
        { text: "  history / clear      command history or clear output" },
        {
          text: "hint: tab autocompletes, up/down recalls history, and secrets exist.",
          tone: "muted",
        },
      ],
    };
  }

  if (cmd === "ls" || cmd === "dir") {
    const showHidden = rest.some((f) => f.includes("a"));
    const items = [
      "about.txt",
      "log.md",
      "work/",
      "art/",
      "photos/",
      ...(showHidden ? [".secret"] : []),
    ];
    return { lines: [{ text: items.join("  ") }] };
  }

  if (cmd === "cat") {
    if (!argLower) {
      return {
        lines: [{ text: "usage: cat <about.txt | log.md | .secret>", tone: "muted" }],
      };
    }
    if (argLower === "about.txt" || argLower === "about") {
      return {
        lines: [
          {
            text: "Making games. Building in Godot and TypeScript. Running AsaBot on my own hardware. Lead Developer at Citradox.",
          },
          {
            text: "Released Cribbage! on Steam, built Grim Lucius, and made Your Only Select for YOMI Hustle.",
          },
        ],
      };
    }
    if (argLower === "log.md" || argLower === "log") {
      return {
        lines: ctx.logEntries.slice(0, 4).map((e) => ({
          text: `${e.date}  ${e.project} — ${e.note}`,
        })),
      };
    }
    if (argLower === ".secret" || argLower === "secret") {
      return {
        lines: [
          {
            text: `You found .secret. Nothing hidden here—just ${ctx.drawingsCount} drawings, ${ctx.photosCount} photos, and a plushie running on Unraid.`,
            tone: "accent",
          },
        ],
      };
    }
    return {
      lines: [{ text: `cat: ${arg}: No such file or directory`, tone: "error" }],
    };
  }

  if (cmd === "open" || cmd === "cd") {
    if (!arg) {
      return {
        lines: [
          {
            text: `usage: ${cmd} <work | art | photos | ${ctx.projects.map((p) => p.slug).slice(0, 3).join(" | ")} | ...>`,
            tone: "muted",
          },
        ],
      };
    }
    const route = resolveRoute(arg, ctx.projects);
    if (!route) {
      return {
        lines: [{ text: `${cmd}: ${arg}: no such room or project`, tone: "error" }],
      };
    }
    return {
      lines: [{ text: `Opening ${route}...`, tone: "muted" }],
      navigateTo: route,
    };
  }

  if (cmd === "theme") {
    const next =
      argLower === "light" || argLower === "dark"
        ? argLower
        : ctx.currentTheme === "dark"
          ? "light"
          : "dark";
    return {
      lines: [
        {
          text: `Theme set to ${next}. (The terminal stays dark.)`,
          tone: "muted",
        },
      ],
      setTheme: next,
    };
  }

  if (cmd === "whoami") {
    return { lines: [{ text: "visitor@lopezey (guest)" }] };
  }

  if (cmd === "pwd") {
    return { lines: [{ text: "/home/eder" }] };
  }

  if (cmd === "date") {
    return { lines: [{ text: new Date().toString() }] };
  }

  if (cmd === "echo") {
    return { lines: [{ text: arg }] };
  }

  if (cmd === "history") {
    if (ctx.history.length === 0) {
      return { lines: [{ text: "(empty)", tone: "muted" }] };
    }
    return {
      lines: ctx.history.map((h, i) => ({
        text: `  ${String(i + 1).padStart(2, " ")}  ${h}`,
      })),
    };
  }

  if (cmd === "neofetch") {
    return {
      lines: [{ text: "Already running above. Nice pixel plushie, right?", tone: "muted" }],
    };
  }

  // ---- Easter eggs --------------------------------------------------------

  if (cmd === "sudo") {
    if (argLower === "make me a sandwich") {
      return { lines: [{ text: "Okay." }] };
    }
    if (argLower === "hire eder") {
      return {
        lines: [
          {
            text: "Permission granted. Check 'open work' to see what I've shipped.",
            tone: "accent",
          },
        ],
      };
    }
    return {
      lines: [
        {
          text: "visitor is not in the sudoers file. This incident will be reported to AsaBot.",
          tone: "error",
        },
      ],
    };
  }

  if (lower === "asabot" || lower === "ping asabot") {
    return {
      lines: [
        {
          text: "PING asabot.unraid.local: 64 bytes — plushie online, hoarding Discord context.",
          tone: "accent",
        },
      ],
    };
  }

  if (lower === "cribbage" || lower === "15-2") {
    return {
      lines: [
        {
          text: "15 for 2, 15 for 4, and a pair is 6. (Try 'open cribbage'.)",
          tone: "accent",
        },
      ],
    };
  }

  if (lower === "yomi" || lower === "hustle") {
    return {
      lines: [{ text: "Character Preload: 0ms frame advantage.", tone: "accent" }],
    };
  }

  if (cmd === "sl") {
    return {
      lines: [
        { text: "      ====        ________                ___________" },
        { text: "  _D _|  |_______/        \\__I_I_____===__|_________|" },
        { text: "   |(_)---  |   H\\________/ |   |        =|___ ___|  " },
        { text: "   /     |  |   H  |  |     |   |         ||_| |_||  " },
        { text: "Choo choo! (Did you mean 'ls'?)", tone: "muted" },
      ],
    };
  }

  if (lower === "matrix" || lower === "hack") {
    return {
      lines: [
        {
          text: "Wake up, Neo... the RGB offset has you. (Try 'open art'.)",
          tone: "accent",
        },
      ],
    };
  }

  if (lower === "coffee" || lower === "brew" || lower === "teapot") {
    return { lines: [{ text: "HTTP 418: I'm a teapot.", tone: "muted" }] };
  }

  if (lower === "42") {
    return { lines: [{ text: "42. (Or 15-2, depending on the hand.)" }] };
  }

  if (lower === "konami") {
    return {
      lines: [{ text: "↑ ↑ ↓ ↓ ← → ← → B A — +30 extra pixels.", tone: "accent" }],
    };
  }

  if (lower.startsWith("rm -rf")) {
    return {
      lines: [
        {
          text: "Nice try. Everything here is static HTML anyway.",
          tone: "error",
        },
      ],
    };
  }

  if (cmd === "exit" || cmd === "quit") {
    return {
      lines: [
        { text: "There is no escape. Try 'open work' instead.", tone: "muted" },
      ],
    };
  }

  if (cmd === "hello" || cmd === "hi" || cmd === "hey") {
    return {
      lines: [{ text: "hey. type 'help' if you want a map." }],
    };
  }

  return {
    lines: [
      {
        text: `${cmd}: command not found. Try 'help'.`,
        tone: "error",
      },
    ],
  };
}
