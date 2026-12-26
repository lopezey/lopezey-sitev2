/**
 * The home page log: dated notes on what changed, newest first. It replaces a
 * "Now" block that went stale between edits; a log is honest about its age
 * because every line carries its own date.
 *
 * Only log what happened. A date without a verifiable event behind it is the
 * one way this section can mislead.
 */
export type LogEntry = {
  /** ISO date, YYYY-MM-DD. */
  date: string;
  project: string;
  note: string;
  href: string;
};

export const log: LogEntry[] = [
  {
    date: "2026-12-26",
    project: "Folly",
    note: "Added a ten-second clip of my strategy game, and three new pictures.",
    href: "/work/folly/",
  },
  {
    date: "2026-12-24",
    project: "Gear HUD",
    note: "Released 1.4 with PUNISH and REVERSAL callouts, a new COUNTER! animation and support for more mods.",
    href: "/work/gear-hud/",
  },
  {
    date: "2026-12-24",
    project: "Folly",
    note: "Added new pictures of my strategy game, with all three races and the war map.",
    href: "/work/folly/",
  },
  {
    date: "2026-12-23",
    project: "Gear HUD",
    note: "Released 1.3 with a one-pick Strive or pixel look, an announcer voice, counters sized by the hit and a new SLASH!",
    href: "/work/gear-hud/",
  },
  {
    date: "2026-12-22",
    project: "Gear HUD",
    note: "Released 1.2 with a LETHAL! warning, a choice of which fighters keep their own health bar, and more super meter spots.",
    href: "/work/gear-hud/",
  },
  {
    date: "2026-12-22",
    project: "AsaBot",
    note: "Added reminders, birthdays and patch alerts.",
    href: "/work/asabot/",
  },
  {
    date: "2026-12-22",
    project: "Your Only HUD",
    note: "Put my HUD editor for YOMI Hustle on GitHub.",
    href: "/work/your-only-hud/",
  },
  {
    date: "2026-12-22",
    project: "Gear HUD",
    note: "Released 1.1.1 on the Steam Workshop, with a choice of pixel or Guilty Gear Strive looks and a crash fix.",
    href: "/work/gear-hud/",
  },
  {
    date: "2026-12-20",
    project: "Gear HUD",
    note: "Released a Guilty Gear Strive-style HUD and character select mod for YOMI Hustle on the Steam Workshop.",
    href: "/work/gear-hud/",
  },
  {
    date: "2026-12-18",
    project: "Your Only Select",
    note: "Added a roster filter for favorites, base and modded characters.",
    href: "/work/your-only-select/",
  },
  {
    date: "2026-12-18",
    project: "AsaBot",
    note: "Added monthly Wrapped recaps, a Who Said It? game, Unraid server alerts and Telegram chat.",
    href: "/work/asabot/",
  },
  {
    date: "2026-12-17",
    project: "Your Only Select",
    note: "Pushed an update to the Steam Workshop.",
    href: "/work/your-only-select/",
  },
  {
    date: "2026-12-16",
    project: "Character Preload",
    note: "Made a second YOMI mod that loads your usual custom characters in the background.",
    href: "/work/character-preload/",
  },
  {
    date: "2026-11-03",
    project: "Drawings",
    note: "Added my Applejack painting to the drawings.",
    href: "/art/?plate=applejack",
  },
];
