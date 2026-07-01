import PageChrome from "../components/sections/pagecrome";
import { infoPageConfig } from "@/config";

export default function About() {
  return (
    <PageChrome>
      <div style={{ maxWidth: "760px" }}>
        {infoPageConfig.eyebrow && (
          <p
            style={{
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontSize: "11px",
              textTransform: "uppercase",
              letterSpacing: "0.16em",
              color: "rgba(0,0,0,0.5)",
              margin: "0 0 20px",
            }}
          >
            {infoPageConfig.eyebrow}
          </p>
        )}

        {infoPageConfig.title && (
          <h1
            style={{
              fontFamily: "'Times New Roman', serif",
              fontWeight: 400,
              fontSize: "clamp(32px, 5vw, 56px)",
              lineHeight: 1.12,
              letterSpacing: "-0.01em",
              margin: "0 0 44px",
            }}
          >
            {infoPageConfig.title}
          </h1>
        )}

        <div style={{ display: "flex", flexDirection: "column", gap: "26px" }}>
          {infoPageConfig.paragraphs.map((paragraph, i) => (
            <p
              key={i}
              style={{
                fontFamily: "'Times New Roman', serif",
                fontSize: "18px",
                lineHeight: 1.75,
                color: "rgba(0,0,0,0.72)",
                margin: 0,
              }}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </PageChrome>
  );
}