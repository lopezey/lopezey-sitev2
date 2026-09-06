export type Drawing = {
  id: string;
  title: string;
  year: number;
  medium: string;
  src: string;
  alt: string;
  width: number;
  height: number;
};

/**
 * Files live in public/art/ as webp, resized to a 1800px long edge at quality
 * 82. Originals totalled 17MB across thirteen files, up to 5.6MB each; the set
 * is now around 1.7MB. Pieces already under 1800px keep their native size
 * rather than being upscaled.
 *
 * TODO(eder): titles are descriptive placeholders. Replace them with whatever
 * you actually call these, and correct any year I guessed wrong.
 *
 * Order here is the order they appear in the gallery. Painted work and line
 * art alternate so the masonry does not clump into two blocks.
 */
export const drawings: Drawing[] = [
  {
    id: "witch-cat",
    title: "Witch cat",
    year: 2025,
    medium: "Digital",
    src: "/art/witch-cat.webp",
    alt: "A small black cat with glowing pale blue eyes, wearing a purple wizard hat and cloak, with large purple ears.",
    width: 1800,
    height: 1800,
  },
  {
    id: "guitar",
    title: "Guitar",
    year: 2025,
    medium: "Digital, line art",
    src: "/art/guitar.webp",
    alt: "Loose multicoloured line drawing of a figure playing an acoustic guitar, doubled and offset over stacked pale green, yellow and white rectangles.",
    width: 1800,
    height: 1800,
  },
  {
    id: "red-glove",
    title: "Red glove",
    year: 2025,
    medium: "Digital",
    src: "/art/red-glove.webp",
    alt: "Profile of a woman with a black bob and a red eye, in a dark high-collared coat, with a red-gloved hand reaching toward her face.",
    width: 1800,
    height: 1800,
  },
  {
    id: "beam-kick",
    title: "Beam kick",
    year: 2025,
    medium: "Digital, line art",
    src: "/art/beam-kick.webp",
    alt: "Line drawing of a figure in glasses thrusting one arm toward the viewer in steep foreshortening, cut across by yellow, green and red beams on a pale green ground.",
    width: 1284,
    height: 1284,
  },
  {
    id: "hillside",
    title: "Hillside",
    year: 2025,
    medium: "Digital",
    src: "/art/hillside.webp",
    alt: "A long-haired figure in a school uniform crouching on grass, head tilted back toward a bright blue sky.",
    width: 1273,
    height: 1800,
  },
  {
    id: "freckles",
    title: "Freckles",
    year: 2025,
    medium: "Digital, line art",
    src: "/art/freckles.webp",
    alt: "Pencil-style line drawing of a freckled figure in round glasses resting their chin on their hands, over a painted green hill and pale sky.",
    width: 1800,
    height: 1800,
  },
  {
    id: "mirrored",
    title: "Mirrored",
    year: 2025,
    medium: "Digital",
    src: "/art/mirrored.webp",
    alt: "Two figures in school uniforms mirrored against a violet background, one inverted above the other, with chromatic fringing and red spatter.",
    width: 1273,
    height: 1800,
  },
  {
    id: "peace-sign",
    title: "Peace sign",
    year: 2025,
    medium: "Digital, line art",
    src: "/art/peace-sign.webp",
    alt: "Cyan line drawing of a smiling figure in glasses pushing both hands toward the viewer in forced perspective, against a yellow, blue and pink diamond pattern.",
    width: 1284,
    height: 1284,
  },
  {
    id: "green-hair",
    title: "Green hair",
    year: 2024,
    medium: "Digital",
    src: "/art/green-hair.webp",
    alt: "Close crop of a green-haired character in a white headband against a flat blue background, with a hand-lettered sign behind them.",
    width: 1800,
    height: 1800,
  },
  {
    id: "offset",
    title: "Offset",
    year: 2025,
    medium: "Digital, line art",
    src: "/art/offset.webp",
    alt: "Line drawing of a bespectacled figure with bobbed hair resting their chin on clasped hands, the linework tripled and offset in red, black and blue.",
    width: 1284,
    height: 1528,
  },
  {
    id: "elf",
    title: "Elf",
    year: 2024,
    medium: "Digital",
    src: "/art/elf.webp",
    alt: "A pale, long-eared elf with white hair and green eyes in a white and gold robe, against a soft green background.",
    width: 1284,
    height: 1276,
  },
  {
    id: "asuka",
    title: "Asuka",
    year: 2024,
    medium: "Digital, fan art",
    src: "/art/asuka.webp",
    alt: "An orange-haired character in a red plugsuit grinning widely and pointing at her own cheek, against a dark grey background.",
    width: 1800,
    height: 1800,
  },
  {
    id: "party-monster",
    title: "Party monster",
    year: 2024,
    medium: "Digital",
    src: "/art/party-monster.webp",
    alt: "A tiny scruffy blue creature with two big pale eyes and a striped party hat, drawn at small scale with heavy colour fringing.",
    width: 300,
    height: 300,
  },
];
