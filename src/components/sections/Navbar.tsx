import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import {
  Menu,
  X,
  Mail,
  Phone,
  MapPin,
  Instagram,
} from "lucide-react";

interface NavLink {
  label: string;
  href: string;
}

type ContactType = "email" | "phone" | "location" | "instagram";

interface ContactDetail {
  type: ContactType;
  label: string;
  value: string;
  href?: string;
}

const CONTACT_ICON: Record<ContactType, typeof Mail> = {
  email: Mail,
  phone: Phone,
  location: MapPin,
  instagram: Instagram,
};

const DEFAULT_LINKS: NavLink[] = [
  { label: "HOME", href: "/" },
  { label: "ABOUT", href: "/about" },
  { label: "SERVICE", href: "/service" },
  { label: "ARTS", href: "/arts" },
  { label: "BLOG", href: "/blog" },
  { label: "CONTACT", href: "/contact" },
];

// Update these with NepaKanvas's real details
const DEFAULT_CONTACT: ContactDetail[] = [
  {
    type: "email",
    label: "Email",
    value: "hello@nepakanvas.com",
    href: "mailto:hello@nepakanvas.com",
  },
  {
    type: "phone",
    label: "Phone",
    value: "+977 985 100 2345",
    href: "tel:+9779851002345",
  },
  {
    type: "location",
    label: "Studio",
    value: "Thamel, Kathmandu, Nepal",
  },
  {
    type: "instagram",
    label: "Instagram",
    value: "@nepakanvas",
    href: "https://instagram.com/nepakanvas",
  },
];

// Simple inline WhatsApp glyph (lucide-react doesn't ship brand icons)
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

// Update with the real WhatsApp number (digits only, no + or spaces) and default message
const WHATSAPP_NUMBER = "9779851002345";
const WHATSAPP_MESSAGE = "What are your prices of canvas?";
const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

interface NavbarProps {
  links?: NavLink[];
  contact?: ContactDetail[];
  onToggle?: (open: boolean) => void;
}

export default function Navbar({
  links = DEFAULT_LINKS,
  contact = DEFAULT_CONTACT,
  onToggle,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [origin, setOrigin] = useState({ x: 0, y: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);

  const toggle = () => {
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setOrigin({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      });
    }
    setIsOpen((prev) => {
      const next = !prev;
      onToggle?.(next);
      return next;
    });
  };

  const close = () => {
    if (!isOpen) return;
    setIsOpen(false);
    onToggle?.(false);
  };

  // Escape key closes the menu
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  // Lock body scroll while the menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      {/* Hamburger / Close toggle button */}
      <button
        ref={buttonRef}
        onClick={toggle}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        style={{
          position: "fixed",
          top: "20px",
          right: "28px",
          zIndex: 110,
          width: "44px",
          height: "44px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "transparent",
          border: "none",
          cursor: "pointer",
          padding: 0,
          pointerEvents: "auto",
        }}
      >
        <span
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.5s cubic-bezier(0.76,0,0.24,1)",
          }}
        >
          {isOpen ? (
            <X size={26} color="#ffffff" strokeWidth={1.5} />
          ) : (
            <Menu size={26} color="#000000" strokeWidth={1.5} />
          )}
        </span>
      </button>

      {/* Circular reveal overlay */}
      <div
        aria-hidden={!isOpen}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 100,
          background: "#0a0a0a",
          clipPath: isOpen
            ? `circle(150% at ${origin.x}px ${origin.y}px)`
            : `circle(0% at ${origin.x}px ${origin.y}px)`,
          transition: "clip-path 0.85s cubic-bezier(0.76,0,0.24,1)",
          pointerEvents: isOpen ? "auto" : "none",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 min(8vw, 120px)",
        }}
      >
        {/* Nav links */}
        <nav
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "0.4em",
          }}
        >
          {links.map((link, i) => (
            <Link
              key={link.label}
              to={link.href}
              onClick={close}
              style={{
                fontFamily: "'Times New Roman', serif",
                fontSize: "clamp(2.4rem, 6vw, 4.5rem)",
                fontWeight: 400,
                color: "#ffffff",
                textDecoration: "none",
                letterSpacing: "0.01em",
                lineHeight: 1.15,
                opacity: isOpen ? 1 : 0,
                transform: isOpen ? "translateY(0px)" : "translateY(24px)",
                transition: `opacity 0.5s ease ${
                  isOpen ? 0.35 + i * 0.07 : 0
                }s, transform 0.5s cubic-bezier(0.22,1,0.36,1) ${
                  isOpen ? 0.35 + i * 0.07 : 0
                }s, opacity 0.15s ease`,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.6")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Contact panel, right side */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            width: "min(320px, 34vw)",
            borderLeft: "1px solid rgba(255,255,255,0.14)",
            paddingLeft: "clamp(24px, 3vw, 48px)",
            opacity: isOpen ? 1 : 0,
            transform: isOpen ? "translateY(0px)" : "translateY(24px)",
            transition: `opacity 0.5s ease ${
              isOpen ? 0.5 : 0
            }s, transform 0.5s cubic-bezier(0.22,1,0.36,1) ${
              isOpen ? 0.5 : 0
            }s, opacity 0.15s ease`,
          }}
        >
          {/* Eyebrow */}
          <div
            style={{
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontSize: "11px",
              textTransform: "uppercase",
              letterSpacing: "0.18em",
              color: "rgba(255,255,255,0.4)",
              marginBottom: "10px",
            }}
          >
            Contact
          </div>

          {/* Brand + status */}
          <div
            style={{
              fontFamily: "'Times New Roman', serif",
              fontSize: "22px",
              color: "#ffffff",
              marginBottom: "6px",
            }}
          >
            NepaKanvas
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              marginBottom: "28px",
            }}
          >
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "#5fe08a",
                boxShadow: "0 0 8px rgba(95,224,138,0.7)",
              }}
            />
            <span
              style={{
                fontFamily: "system-ui, -apple-system, sans-serif",
                fontSize: "12px",
                color: "rgba(255,255,255,0.55)",
              }}
            >
              Open for new orders
            </span>
          </div>

          {/* Contact rows */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              width: "100%",
              marginBottom: "28px",
            }}
          >
            {contact.map((item) => {
              const Icon = CONTACT_ICON[item.type];
              const content = (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    gap: "10px",
                    width: "100%",
                  }}
                >
                  <div style={{ textAlign: "right" }}>
                    <div
                      style={{
                        fontFamily: "system-ui, -apple-system, sans-serif",
                        fontSize: "10px",
                        textTransform: "uppercase",
                        letterSpacing: "0.12em",
                        color: "rgba(255,255,255,0.4)",
                        marginBottom: "2px",
                      }}
                    >
                      {item.label}
                    </div>
                    <div
                      style={{
                        fontFamily: "system-ui, -apple-system, sans-serif",
                        fontSize: "14.5px",
                        color: "#ffffff",
                      }}
                    >
                      {item.value}
                    </div>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "30px",
                      height: "30px",
                      borderRadius: "50%",
                      border: "1px solid rgba(255,255,255,0.18)",
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={13} color="#ffffff" strokeWidth={1.5} />
                  </div>
                </div>
              );

              return item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.type === "instagram" ? "_blank" : undefined}
                  rel={
                    item.type === "instagram"
                      ? "noopener noreferrer"
                      : undefined
                  }
                  style={{
                    textDecoration: "none",
                    transition: "opacity 0.3s ease",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.opacity = "0.6")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.opacity = "1")
                  }
                >
                  {content}
                </a>
              ) : (
                <div key={item.label}>{content}</div>
              );
            })}
          </div>

          {/* CTA */}
          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "12px 20px",
              borderRadius: "999px",
              border: "1px solid rgba(255,255,255,0.3)",
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontSize: "13px",
              color: "#ffffff",
              textDecoration: "none",
              transition: "background 0.3s ease, border-color 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#25D366";
              e.currentTarget.style.borderColor = "#25D366";
              e.currentTarget.style.color = "#0a0a0a";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)";
              e.currentTarget.style.color = "#ffffff";
            }}
          >
            Start a conversation
            <WhatsAppIcon size={16} />
          </a>
        </div>
      </div>
    </>
  );
}