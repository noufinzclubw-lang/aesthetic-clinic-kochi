import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { clinic } from "@/config/clinic";
export async function GET(req: Request) {
  const t = (new URL(req.url).searchParams.get("t") || clinic.tagline).slice(0, 110);
  const data = await readFile(join(process.cwd(), "src/fonts/marcellus.ttf"));
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#F7F5F3", color: "#2B1A12", padding: 80, fontFamily: "Marcellus" }}>
      <div style={{ display: "flex", fontSize: 30, letterSpacing: 6 }}>{clinic.name.toUpperCase()}</div>
      <div style={{ display: "flex", fontSize: t.length > 50 ? 68 : 88, lineHeight: 1.1 }}>{t}</div>
      <div style={{ display: "flex", width: 120, height: 4, background: clinic.accent }} />
    </div>, { width: 1200, height: 630, fonts: [{ name: "Marcellus", data }] });
}
