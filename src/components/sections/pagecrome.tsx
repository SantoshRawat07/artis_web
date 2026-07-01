import type { ReactNode } from "react";
import { Link } from "react-router";
import { siteConfig } from "@/config";
import Navbar from "../sections/Navbar";

interface PageChromeProps {
  children: ReactNode;
}

export default function PageChrome({ children }: PageChromeProps) {
  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        width: "100%",
        background: "#ffffff",
        color: "#000000",
      }}
    >
      {/* Top-left logo, links back home */}
      {siteConfig.brandName && (
        <Link
          to="/"
          style={{
            position: "fixed",
            top: "24px",
            left: "32px",
            zIndex: 20,
            fontFamily: "'Times New Roman', serif",
            fontSize: "18px",
            fontWeight: 400,
            color: "#000000",
            letterSpacing: "0.05em",
            textDecoration: "none",
            transition: "opacity 0.3s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.6")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
        >
          {siteConfig.brandName}
        </Link>
      )}

      {/* Hamburger nav, same on every page */}
      <Navbar />

      <main
        style={{
          paddingTop: "128px",
          paddingBottom: "120px",
          paddingLeft: "min(8vw, 120px)",
          paddingRight: "min(8vw, 120px)",
        }}
      >
        {children}
      </main>

      {siteConfig.copyright && (
        <div
          style={{
            position: "absolute",
            bottom: "20px",
            left: "50%",
            transform: "translateX(-50%)",
            fontFamily: "system-ui, -apple-system, sans-serif",
            fontSize: "12px",
            fontWeight: 400,
            color: "#000000",
            opacity: 0.5,
            letterSpacing: "0.02em",
          }}
        >
          {siteConfig.copyright}
        </div>
      )}
    </div>
  );
}