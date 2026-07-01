import PageChrome from "../components/sections/pagecrome";
import { infoPageConfig } from "@/config";

export default function Service() {
  return (
    <PageChrome>
      <div>
        {infoPageConfig.servicesLabel && (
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
            {infoPageConfig.servicesLabel}
          </p>
        )}

        <h1
          style={{
            fontFamily: "'Times New Roman', serif",
            fontWeight: 400,
            fontSize: "clamp(32px, 5vw, 56px)",
            lineHeight: 1.12,
            letterSpacing: "-0.01em",
            margin: "0 0 56px",
          }}
        >
          Service
        </h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1px",
            background: "rgba(0,0,0,0.1)",
          }}
        >
          {infoPageConfig.services.map((service) => (
            <div
              key={service.title}
              style={{
                background: "#ffffff",
                padding: "40px 32px",
              }}
            >
              <h3
                style={{
                  fontFamily: "'Times New Roman', serif",
                  fontWeight: 400,
                  fontSize: "24px",
                  lineHeight: 1.25,
                  margin: "0 0 12px",
                }}
              >
                {service.title}
              </h3>
              <p
                style={{
                  fontFamily: "system-ui, -apple-system, sans-serif",
                  fontSize: "14px",
                  lineHeight: 1.65,
                  color: "rgba(0,0,0,0.6)",
                  margin: 0,
                }}
              >
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </PageChrome>
  );
}