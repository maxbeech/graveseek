import { ImageResponse } from "next/og";
import { COLOR, MARK } from "@/lib/brand";

// Favicon: the headstone mark on a slate-ink tile, matching the header wordmark.
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex" }}>
        <svg width="32" height="32" viewBox={MARK.viewBox}>
          <rect width="32" height="32" rx="7" fill={COLOR.ink900} />
          <path d={MARK.stone} fill={COLOR.moss400} />
          <path d={MARK.rule} stroke={COLOR.paper} strokeWidth={1.4} strokeLinecap="round" />
          <path d={MARK.plaque} fill={COLOR.paper} />
        </svg>
      </div>
    ),
    { ...size },
  );
}
