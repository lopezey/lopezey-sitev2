import { axisFrom } from "@/lib/wall";

/**
 * A drawing in the gallery.
 *
 * `title` is optional on purpose: name the pieces you have names for, leave it
 * off (or empty) for the rest and they show as "Untitled". Mixing the two is
 * fine and reads as deliberate rather than unfinished.
 *
 * `alt` is the description a screen reader gets, and is required whether or
 * not there is a title. Keep it real.
 */
export type Drawing = {
  id: string;
  /** Omit or leave empty to show the piece as "Untitled". */
  title?: string;
  year: number;
  medium: string;
  src: string;
  alt: string;
  width: number;
  height: number;
};

/**
 * The one place a plate's label is composed, so the gallery, the lightbox and
 * the home-page strip can never drift apart.
 */
export function caption(d: Drawing): string {
  const name = d.title?.trim() || "Untitled";
  return `${name} · ${d.year} · ${d.medium}`;
}

/**
 * Files live in public/art/ as webp, resized to an 1800px long edge at
 * quality 82. Add new work with `npm run art -- <file>`, which writes the
 * entry below for you.
 *
 * Newest work appears first. Within each year, painted work and line art are
 * arranged to keep the gallery from settling into two separate blocks.
 */
export const drawings: Drawing[] = [
  {
    id: "applejack",
    title: "Applejack",
    year: 2026,
    medium: "Digital",
    src: "/art/applejack.webp",
    alt: "Painted portrait of Applejack, an orange pony with a blonde mane, green eyes, and a brown cowboy hat.",
    width: 1800,
    height: 1800,
  },
  {
    id: "asa",
    title: "Asa",
    year: 2026,
    medium: "Digital",
    src: "/art/asa.webp",
    alt: "Animated portrait of Asa, with long dark hair and blunt bangs against a white background.",
    width: 480,
    height: 480,
  },
{
    id: "pocket",
    title: "pocket", // optional — empty shows "Untitled"
    year: 2026,
    medium: "Digital",
    src: "/art/pocket.webp",
    alt: "Digital illustration of a character with messy black hair, pale skin, and a distant expression looking to the side. They wear a dark blue-gray coat with a popped collar, a red scarf draped around their neck, and a black necktie against a textured green background.",
    width: 1800,
    height: 1800,
  }, 
{
  id: "vampnation",
  title: "vampirenation",
  year: 2026,
  medium: "Digital",
  src: "/art/vampnation.webp",
  alt: "Portrait of a red-eyed vampire with short dark hair, small fangs, a black outfit, and a red pendant against a bright red background.",
  width: 1800,
  height: 1800,
},
  {
    id: "freiren",
    title: "Frieren",
    year: 2026,
    medium: "Digital",
    src: "/art/freiren.webp",
    alt: "Close-up portrait of Frieren, a white-haired elf with green eyes and a white and gold robe, against a textured green background.",
    width: 1800,
    height: 1800,
  },
  {
    id: "red-glove",
    title: "Mina",
    year: 2026,
    medium: "Digital",
    src: "/art/red-glove.webp",
    alt: "Profile of a woman with a black bob and a red eye, in a dark high-collared coat, with a red-gloved hand reaching toward her face.",
    width: 1800,
    height: 1800,
  },
  {
    id: "mirrored",
    title: "Mirrored",
    year: 2026,
    medium: "Digital",
    src: "/art/mirrored.webp",
    alt: "Two figures in school uniforms mirrored against a violet background, one inverted above the other, with chromatic fringing and red spatter.",
    width: 1273,
    height: 1800,
  },
  {
    id: "green-hair",
    title: "A.B.A.",
    year: 2026,
    medium: "Digital",
    src: "/art/green-hair.webp",
    alt: "Close crop of a green-haired character in a white headband against a flat blue background, with a hand-lettered sign behind them.",
    width: 1800,
    height: 1800,
  },
  {
    id: "witch-cat",
    title: "Rem",
    year: 2026,
    medium: "Digital",
    src: "/art/witch-cat.webp",
    alt: "A small black cat with glowing pale blue eyes, wearing a purple wizard hat and cloak, with large purple ears.",
    width: 1800,
    height: 1800,
  },
  {
    id: "party-monster",
    title: "Lil' Helper",
    year: 2026,
    medium: "Digital",
    src: "/art/party-monster.webp",
    alt: "A tiny scruffy blue creature with two big pale eyes and a striped party hat, drawn at small scale with heavy color fringing.",
    width: 300,
    height: 300,
  },
  {
    id: "asuka",
    title: "Asuka",
    year: 2026,
    medium: "Digital",
    src: "/art/asuka.webp",
    alt: "An orange-haired character in a red plugsuit grinning widely and pointing at her own cheek, against a dark gray background.",
    width: 1800,
    height: 1800,
  },
  {
    id: "hillside",
    title: "yoru",
    year: 2025,
    medium: "Digital",
    src: "/art/hillside.webp",
    alt: "A long-haired figure in a school uniform crouching on grass, head tilted back toward a bright blue sky.",
    width: 1273,
    height: 1800,
  },
  {
    id: "freckles",
    title: "",
    year: 2025,
    medium: "Line art",
    src: "/art/freckles.webp",
    alt: "Pencil-style line drawing of a freckled figure in round glasses resting their chin on their hands, over a painted green hill and pale sky.",
    width: 1800,
    height: 1800,
  },
  {
    id: "beam-kick",
    title: "",
    year: 2025,
    medium: "Line art",
    src: "/art/beam-kick.webp",
    alt: "Line drawing of a figure in glasses thrusting one arm toward the viewer in steep foreshortening, cut across by yellow, green and red beams on a pale green ground.",
    width: 1284,
    height: 1284,
  },
  {
    id: "peace-sign",
    title: "",
    year: 2025,
    medium: "Line art",
    src: "/art/peace-sign.webp",
    alt: "Cyan line drawing of a smiling figure in glasses pushing both hands toward the viewer in forced perspective, against a yellow, blue and pink diamond pattern.",
    width: 1284,
    height: 1284,
  },
  {
    id: "guitar",
    title: "party",
    year: 2025,
    medium: "Line art",
    src: "/art/guitar.webp",
    alt: "Loose multicolored line drawing of a figure playing an acoustic guitar, doubled and offset over stacked pale green, yellow and white rectangles.",
    width: 1800,
    height: 1800,
  },
  {
    id: "offset",
    title: "mood",
    year: 2024,
    medium: "Line art",
    src: "/art/offset.webp",
    alt: "Line drawing of a bespectacled figure with bobbed hair resting their chin on clasped hands, the linework tripled and offset in red, black and blue.",
    width: 1284,
    height: 1528,
  },
];

/**
 * Year and medium chips. Either axis disappears on its own if the collection
 * ever narrows to a single value, so the filters never offer a lone choice.
 */
export const artAxes = [
  axisFrom<Drawing, number>(
    "Year",
    drawings,
    (d) => d.year,
    (a, b) => b - a,
  ),
  axisFrom<Drawing, string>(
    "Medium",
    drawings,
    (d) => d.medium,
    (a, b) => a.localeCompare(b),
  ),
].filter((axis) => axis !== null);
