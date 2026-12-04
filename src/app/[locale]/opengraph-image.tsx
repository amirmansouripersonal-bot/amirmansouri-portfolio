import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { getContent, isLocale } from "@/content/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "fa";
  const content = getContent(locale);
  const font = await readFile(path.join(process.cwd(), "src/app/fonts/Vazirmatn-Bold.woff2"));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          background: "#F7F4EC",
          color: "#1E2230",
          padding: 72,
          fontFamily: "Vazirmatn",
        }}
      >
        <div style={{ fontSize: 76, fontWeight: 700 }}>{content.person.name}</div>
        <div style={{ fontSize: 36, marginTop: 16, color: "#3A47D5" }}>{content.person.title}</div>
      </div>
    ),
    { ...size, fonts: [{ name: "Vazirmatn", data: font, weight: 700, style: "normal" }] },
  );
}
