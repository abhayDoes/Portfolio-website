import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 8,
          background:
            "linear-gradient(135deg, #120a1e 0%, #B9456E 45%, #F47B20 80%, #2BC7B9 100%)",
          boxShadow: "inset 0 1px 1px rgba(255,255,255,0.35)",
        }}
      >
        <div
          style={{
            display: "flex",
            color: "white",
            fontFamily: "system-ui, sans-serif",
            fontWeight: 800,
            fontSize: 23,
            lineHeight: 1,
            letterSpacing: -1,
          }}
        >
          A
        </div>
      </div>
    ),
    { ...size }
  );
}
