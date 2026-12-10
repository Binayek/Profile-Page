import { ImageResponse } from "next/og";

export const alt = "Binayek Banstola — Computer Engineering Student";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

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
          padding: "72px",
          background: "#111827",
          color: "#f9fafb",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            color: "#a7f3d0",
            fontSize: 24,
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              background: "#34d399",
            }}
          />
          PORTFOLIO
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 72, fontWeight: 700, letterSpacing: -3 }}>
            Binayek Banstola
          </div>
          <div style={{ fontSize: 32, color: "#d1d5db" }}>
            Computer Engineering Student · Nepal
          </div>
        </div>
        <div style={{ fontSize: 22, color: "#9ca3af" }}>
          Projects · Writing · Technology
        </div>
      </div>
    ),
    size,
  );
}
