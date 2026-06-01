import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Devi — The AI co-founder that actually knows your work";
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
          justifyContent: "space-between",
          padding: "72px",
          background:
            "linear-gradient(135deg, #0E0B1F 0%, #2D1B4E 50%, #1A1335 100%)",
          color: "#FAF6EE",
          fontFamily: "serif",
          position: "relative",
        }}
      >
        {/* gold halo orb top right */}
        <div
          style={{
            position: "absolute",
            top: "-160px",
            right: "-160px",
            width: "560px",
            height: "560px",
            borderRadius: "9999px",
            background:
              "radial-gradient(circle, rgba(233,208,164,0.55) 0%, rgba(212,165,116,0.25) 40%, transparent 70%)",
            display: "flex",
          }}
        />

        {/* wordmark */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "9999px",
              background:
                "radial-gradient(circle at 30% 30%, #FBF6EE 0%, #D4A574 40%, #5E3D8F 80%)",
              display: "flex",
            }}
          />
          <div
            style={{
              fontSize: "32px",
              letterSpacing: "-0.01em",
              color: "#FAF6EE",
            }}
          >
            Devi
          </div>
        </div>

        {/* main copy */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            maxWidth: "900px",
          }}
        >
          <div
            style={{
              fontSize: "78px",
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              color: "#FAF6EE",
              display: "flex",
            }}
          >
            The AI co-founder that actually knows your work.
          </div>
          <div
            style={{
              fontSize: "28px",
              lineHeight: 1.4,
              color: "rgba(250,246,238,0.7)",
              display: "flex",
            }}
          >
            Reads your Notion. Watches your GitHub. Talks to you like a
            real partner. Open source.
          </div>
        </div>

        {/* footer line */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: "22px",
            color: "rgba(212,165,116,0.95)",
          }}
        >
          <div style={{ display: "flex" }}>devi.ai</div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 22px",
              border: "1px solid rgba(212,165,116,0.4)",
              borderRadius: "999px",
              color: "#D4A574",
              fontSize: "20px",
            }}
          >
            <span style={{ display: "flex" }}>●</span> Private beta open
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
