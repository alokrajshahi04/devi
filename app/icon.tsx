import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default async function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(circle at 30% 30%, #FBF6EE 0%, #D4A574 40%, #2D1B4E 80%)",
          borderRadius: "999px",
          color: "#0E0B1F",
          fontSize: "20px",
          fontWeight: 700,
        }}
      >
        d
      </div>
    ),
    { ...size }
  );
}
