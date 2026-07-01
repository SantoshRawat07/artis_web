import { Mail, Phone, MapPin, Instagram } from "lucide-react";
import PageChrome from "../components/sections/pagecrome";
import { infoPageConfig } from "@/config";

const ICON_BY_LABEL: Record<string, typeof Mail> = {
  Email: Mail,
  Phone: Phone,
  Studio: MapPin,
  Instagram: Instagram,
};

// Keep in sync with components/Navbar.tsx
const WHATSAPP_NUMBER = "9779851002345";
const WHATSAPP_MESSAGE = "Hi! I'd like to know more about your canvas art.";
const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

function WhatsAppIcon({ size = 15 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12.004 2C6.486 2 2 6.486 2 12.004c0 1.94.548 3.804 1.588 5.418L2 22l4.688-1.552a9.96 9.96 0 0 0 5.316 1.526h.004c5.518 0 10.004-4.486 10.004-10.004C22 6.486 17.518 2 12.004 2zm0 18.163h-.003a8.14 8.14 0 0 1-4.15-1.14l-.298-.177-3.08 1.02.995-2.997-.194-.308a8.13 8.13 0 0 1-1.256-4.36c0-4.5 3.66-8.16 8.163-8.16 4.502 0 8.16 3.66 8.16 8.163 0 4.502-3.658 8.16-8.16 8.16z" />
    </svg>
  );
}

export default function Contact() {
  return (
    <PageChrome>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "64px",
          alignItems: "start",
        }}
      >
        {/* Left: intro */}
        <div>
          {infoPageConfig.contactLabel && (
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
              {infoPageConfig.contactLabel}
            </p>
          )}

          <h1
            style={{
              fontFamily: "'Times New Roman', serif",
              fontWeight: 400,
              fontSize: "clamp(32px, 5vw, 52px)",
              lineHeight: 1.15,
              letterSpacing: "-0.01em",
              margin: "0 0 28px",
            }}
          >
            Let's create
            <br />
            something together
          </h1>

          <p
            style={{
              fontFamily: "'Times New Roman', serif",
              fontSize: "18px",
              lineHeight: 1.75,
              color: "rgba(0,0,0,0.72)",
              margin: "0 0 36px",
              maxWidth: "480px",
            }}
          >
            Send a photo, a brief, or just an idea — commissions, wall
            paintings, live wedding painting, and custom orders all start with
            a conversation.
          </p>

          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "13px 22px",
              borderRadius: "999px",
              border: "1px solid rgba(0,0,0,0.3)",
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontSize: "13px",
              color: "#000000",
              textDecoration: "none",
              transition: "background 0.3s ease, border-color 0.3s ease, color 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#25D366";
              e.currentTarget.style.borderColor = "#25D366";
              e.currentTarget.style.color = "#ffffff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.borderColor = "rgba(0,0,0,0.3)";
              e.currentTarget.style.color = "#000000";
            }}
          >
            Message us on WhatsApp
            <WhatsAppIcon size={16} />
          </a>
        </div>

        {/* Right: contact details */}
        <div
          style={{
            borderLeft: "1px solid rgba(0,0,0,0.12)",
            paddingLeft: "clamp(24px, 3vw, 48px)",
            display: "flex",
            flexDirection: "column",
            gap: "28px",
          }}
        >
          {infoPageConfig.contactEntries.map((entry) => {
            const Icon = ICON_BY_LABEL[entry.label] ?? Mail;
            return (
              <div
                key={entry.label}
                style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}
              >
                <div
                  style={{
                    width: "34px",
                    height: "34px",
                    borderRadius: "50%",
                    border: "1px solid rgba(0,0,0,0.18)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Icon size={15} strokeWidth={1.5} />
                </div>
                <div>
                  <p
                    style={{
                      fontFamily: "system-ui, -apple-system, sans-serif",
                      fontSize: "10.5px",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      color: "rgba(0,0,0,0.42)",
                      margin: "0 0 4px",
                    }}
                  >
                    {entry.label}
                  </p>
                  {entry.href ? (
                    <a
                      href={entry.href}
                      target={entry.label === "Instagram" ? "_blank" : undefined}
                      rel={
                        entry.label === "Instagram"
                          ? "noopener noreferrer"
                          : undefined
                      }
                      style={{
                        fontFamily: "system-ui, -apple-system, sans-serif",
                        fontSize: "15px",
                        color: "#000000",
                        textDecoration: "none",
                        transition: "opacity 0.3s ease",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.6")}
                      onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                    >
                      {entry.value}
                    </a>
                  ) : (
                    <p
                      style={{
                        fontFamily: "system-ui, -apple-system, sans-serif",
                        fontSize: "15px",
                        color: "#000000",
                        whiteSpace: "pre-line",
                        margin: 0,
                        lineHeight: 1.5,
                      }}
                    >
                      {entry.value}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </PageChrome>
  );
}