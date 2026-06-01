import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Try Devi — the AI co-founder that knows your work";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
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
          gap: "40px",
          background:
            "radial-gradient(ellipse at center, #2D1B4E 0%, #0E0B1F 70%)",
          color: "#FAF6EE",
          position: "relative",
        }}
      >
        {/* big orb */}
        <div
          style={{
            width: "380px",
            height: "380px",
            borderRadius: "9999px",
            background:
              "radial-gradient(circle at 30% 30%, #FBF6EE 0%, #D4A574 35%, #5E3D8F 75%, #1A1335 100%)",
            display: "flex",
            boxShadow: "0 0 120px rgba(212,165,116,0.4)",
          }}
        />
        <div
          style={{
            fontSize: "56px",
            fontFamily: "serif",
            letterSpacing: "-0.01em",
            display: "flex",
          }}
        >
          Devi
        </div>
        <div
          style={{
            fontSize: "26px",
            color: "rgba(250,246,238,0.7)",
            display: "flex",
          }}
        >
          Live demo · no signup · talks back
        </div>
      </div>
    ),
    { ...size }
  );
}
