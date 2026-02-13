import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "SnipStash - Your Code Snippets, Organized";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #0a0f1e 0%, #141b2d 50%, #0a0f1e 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {/* Glow */}
        <div
          style={{
            position: "absolute",
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: "rgba(99, 102, 241, 0.15)",
            filter: "blur(80px)",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        />

        {/* Icon */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 80,
            height: 80,
            borderRadius: 20,
            background: "rgba(99, 102, 241, 0.15)",
            marginBottom: 24,
          }}
        >
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
        </div>

        <div
          style={{
            fontSize: 64,
            fontWeight: 800,
            color: "#f1f5f9",
            marginBottom: 16,
          }}
        >
          SnipStash
        </div>

        <div
          style={{
            fontSize: 28,
            color: "#94a3b8",
            maxWidth: 600,
            textAlign: "center",
          }}
        >
          Your code snippets, organized.
        </div>
      </div>
    ),
    { ...size }
  );
}
