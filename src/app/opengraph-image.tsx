import { ImageResponse } from "next/og";

export const alt = "Forja — Tu mentor de ingeniería de software";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0c1322", color: "#e6ebf5", padding: 72 }}>
        <div style={{ fontSize: 40, fontWeight: 700, display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 28, height: 28, borderRadius: 14, background: "#ffb627" }} />
          Forja
        </div>
        <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.05, maxWidth: 950 }}>
          Aprende ingeniería de software con un plan, no a ciegas.
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ height: 12, borderRadius: 6, background: "linear-gradient(90deg,#56647f,#6c7ff0,#ffb627,#ffe08a)" }} />
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#9ca8c1" }}>
            <span>Aprendiz</span><span>Junior</span><span>Semi-senior</span><span>Senior</span><span>Staff</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
