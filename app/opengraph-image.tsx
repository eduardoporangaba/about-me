import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/*
 * Imagem de prévia exibida quando o link do site é compartilhado
 * (WhatsApp, LinkedIn, Discord, X...). Gerada uma vez no build.
 */
export const alt = "Eduardo Porangaba: Desenvolvimento Web e T.I.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const tags = ["React", "TypeScript", "Next.js", "Suporte & Infra de T.I."];

export default async function OpengraphImage() {
  const root = process.cwd();
  const fontDir = join(root, "node_modules/@fontsource/roboto/files");
  const [logo, robotoRegular, robotoBlack] = await Promise.all([
    readFile(join(root, "app/icon.png")),
    readFile(join(fontDir, "roboto-latin-400-normal.woff")),
    readFile(join(fontDir, "roboto-latin-900-normal.woff")),
  ]);
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#0b0614",
          backgroundImage:
            "radial-gradient(circle at 12% 8%, rgba(168,85,247,0.45), transparent 45%), radial-gradient(circle at 92% 30%, rgba(34,211,238,0.22), transparent 40%), radial-gradient(circle at 55% 110%, rgba(244,114,182,0.18), transparent 45%)",
          color: "#e4e4e7",
          fontFamily: "Roboto",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={72} height={72} alt="" />
          <span style={{ fontSize: 28, color: "#c4b5fd", letterSpacing: 4 }}>
            PORTFÓLIO
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 34, color: "rgba(196,181,253,0.85)" }}>
            Opa! me chamo
          </span>
          <span
            style={{
              fontSize: 112,
              fontWeight: 900,
              lineHeight: 1.02,
              letterSpacing: -3,
              textTransform: "uppercase",
              backgroundImage: "linear-gradient(90deg, #c4b5fd, #22d3ee 55%, #a855f7)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Eduardo Porangaba
          </span>
        </div>

        <div style={{ display: "flex", gap: 14 }}>
          {tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: 26,
                padding: "10px 22px",
                borderRadius: 999,
                border: "1px solid rgba(196,181,253,0.3)",
                backgroundColor: "rgba(20,11,38,0.7)",
                color: "#c4b5fd",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Roboto", data: robotoRegular, weight: 400, style: "normal" },
        { name: "Roboto", data: robotoBlack, weight: 900, style: "normal" },
      ],
    },
  );
}
