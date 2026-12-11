import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#1b1c1e",
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 700, color: "#f4f0e8" }}>
          Trần Vũ Hoàng
        </div>
        <div style={{ fontSize: 32, color: "#d1703f", marginTop: 16 }}>
          Backend Software Engineer
        </div>
      </div>
    ),
    { ...size }
  );
}
