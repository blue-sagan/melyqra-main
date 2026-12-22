import { ImageResponse } from "next/og";

export const runtime = "edge";
export const dynamic = "force-static";
export const alt = "Melyqra Tech — Custom Software, AI and Digital Products";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "72px 84px", background: "linear-gradient(135deg, #10241d 0%, #173e32 58%, #0d1820 100%)", color: "#f7f8f3", fontFamily: "Arial, sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 54, height: 54, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", background: "#d7c18b", color: "#173e32", fontSize: 30, fontWeight: 800 }}>M</div>
          <div style={{ display: "flex", flexDirection: "column" }}><span style={{ fontSize: 23, fontWeight: 700, letterSpacing: 3 }}>MELYQRA TECH</span><span style={{ fontSize: 15, color: "#c9d7ce" }}>Independent technology company · Nairobi, Kenya</span></div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 980 }}>
          <div style={{ fontSize: 64, lineHeight: 1.08, fontWeight: 750 }}>Software, AI &amp; digital products.</div>
          <div style={{ fontSize: 29, color: "#d7c18b" }}>Built around the way your business works.</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 19, color: "#d7e2da" }}><span>Custom software · AI solutions · Digital systems</span><span>melyqratech.site</span></div>
      </div>
    ),
    { ...size },
  );
}
