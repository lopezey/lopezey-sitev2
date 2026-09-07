import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/content/site";

export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// `output: export` refuses a metadata route that has not declared how it is
// rendered. The card depends on nothing per-request, so it is generated once
// at build time and written out as a plain file.
export const dynamic = "force-static";

/**
 * The share card: the wordmark, out of register, on ink.
 *
 * Fonts are read from disk rather than through next/font, which ImageResponse
 * cannot see. They are committed under assets/ so a clean build never has to
 * reach the network. Satori renders a font's default instance and ignores
 * variation axes, so this is static Archivo ExtraBold at normal width; the
 * expanded look the site gets from `font-stretch: 125%` is approximated with
 * letter-spacing instead.
 */
const [display, mono] = await Promise.all([
  readFile(join(process.cwd(), "assets/Archivo-ExtraBold.ttf")),
  readFile(join(process.cwd(), "assets/JetBrainsMono-Medium.ttf")),
]);

const INK = "#111013";
const PAPER = "#f0ede6";
const RED = "#ff3b45";
const BLUE = "#4d7dff";
const CYAN = "#28c8e8";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: INK,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        {/* Three passes of the same word. Red and blue print wide of the key
            plate, which is the whole identity of the site in one mark. */}
        <div style={{ display: "flex", position: "relative" }}>
          <div
            style={{
              position: "absolute",
              left: -14,
              top: 0,
              fontFamily: "Archivo",
              fontSize: 250,
              letterSpacing: "-0.04em",
              color: RED,
              display: "flex",
            }}
          >
            EDER
          </div>
          <div
            style={{
              position: "absolute",
              left: 14,
              top: 0,
              fontFamily: "Archivo",
              fontSize: 250,
              letterSpacing: "-0.04em",
              color: BLUE,
              display: "flex",
            }}
          >
            EDER
          </div>
          <div
            style={{
              fontFamily: "Archivo",
              fontSize: 250,
              letterSpacing: "-0.04em",
              color: PAPER,
              display: "flex",
            }}
          >
            EDER
          </div>
        </div>

        <div
          style={{
            marginTop: 42,
            fontFamily: "JetBrains Mono",
            fontSize: 26,
            letterSpacing: "0.24em",
            color: "#9b98a3",
            display: "flex",
          }}
        >
          SOFTWARE ENGINEER · GAMES AND WEB
        </div>

        {/* The ink density strip along the foot. */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 14,
            display: "flex",
          }}
        >
          <div style={{ flex: 1, background: RED }} />
          <div style={{ flex: 1, background: BLUE }} />
          <div style={{ flex: 1, background: CYAN }} />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Archivo", data: display, style: "normal", weight: 800 },
        { name: "JetBrains Mono", data: mono, style: "normal", weight: 500 },
      ],
    },
  );
}
