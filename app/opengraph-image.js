import { ImageResponse } from "next/og";
import { person } from "@/data";
import colors from "@/theme";

export const alt = `${person.name}, ${person.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The picture shown when the site is shared on LinkedIn, WhatsApp or X
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 84,
          background: colors.ground,
          color: colors.ink,
        }}
      >
        <div style={{ display: "flex", fontSize: 36, color: colors.muted }}>
          {person.role}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ display: "flex", fontSize: 112, letterSpacing: -4 }}>
            {person.name}
          </div>
          <div style={{ display: "flex", fontSize: 40, color: colors.soft }}>
            {person.headline}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
