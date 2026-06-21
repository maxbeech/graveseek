import { ImageResponse } from "next/og";
import { COLOR, MARK } from "@/lib/brand";
import { SITE } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${SITE.name} — ${SITE.tagline}`;

export default function Og() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: COLOR.paper,
          padding: "72px 80px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="72" height="72" viewBox={MARK.viewBox}>
            <path d={MARK.stone} fill={COLOR.moss500} />
            <path d={MARK.rule} stroke={COLOR.paper} strokeWidth={1.4} strokeLinecap="round" />
            <path d={MARK.plaque} fill={COLOR.paper} />
          </svg>
          <div style={{ display: "flex", fontSize: 44, fontWeight: 600, color: COLOR.ink900 }}>
            <span>Grave</span><span style={{ color: COLOR.moss600 }}>Seek</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 68, fontWeight: 600, color: COLOR.ink900, lineHeight: 1.05, maxWidth: 900 }}>
            Find a grave, a cemetery, and the story on the stone.
          </div>
          <div style={{ fontSize: 30, color: COLOR.ink500, marginTop: 24 }}>
            Free gravestone finder &amp; cemetery records · graveseek.com
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ height: 6, width: 120, background: COLOR.brass400 }} />
          <div style={{ fontSize: 22, color: COLOR.ink400, letterSpacing: 4, textTransform: "uppercase" }}>A community archive</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
