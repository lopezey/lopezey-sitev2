import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { themeAccent } from "@/lib/theme";

export const alt = "lopezey";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The card is generated once at build time and exported as a plain PNG.
export const dynamic = "force-static";

const display = await readFile(
  join(process.cwd(), "assets/Archivo-ExtraBold.ttf"),
);

const INK = "#111013";
const PAPER = "#f0ede6";
const RED = themeAccent.dark.red;
const BLUE = themeAccent.dark.blue;

const wordStyle = {
  position: "absolute" as const,
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontFamily: "Archivo",
  fontSize: 190,
  fontWeight: 800,
  letterSpacing: "-0.04em",
  lineHeight: 1,
};

function Word({ color, x = 0 }: { color: string; x?: number }) {
  return (
    <div style={{ ...wordStyle, color, transform: `translateX(${x}px)` }}>
      lopezey
    </div>
  );
}

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        background: INK,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: 1080,
          height: 360,
          position: "relative",
          display: "flex",
        }}
      >
        <Word color={RED} x={-11} />
        <Word color={BLUE} x={11} />
        <Word color={PAPER} />
      </div>
    </div>,
    {
      ...size,
      fonts: [
        {
          name: "Archivo",
          data: display,
          style: "normal",
          weight: 800,
        },
      ],
    },
  );
}
