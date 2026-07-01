import { useEffect } from "react";
import { X } from "lucide-react";
import type { ImageItem } from "@/config";
import { overlayConfig } from "@/config";

function formatPrice(price: number) {
  return `NPR ${price.toLocaleString("en-NP")}`;
}

interface Props {
  image: ImageItem | null;
  onClose: () => void;
  onAddToCart?: (image: ImageItem) => void;
  onOrderNow?: (image: ImageItem) => void;
}

export default function ImageDetailOverlay({
  image,
  onClose,
  onAddToCart,
  onOrderNow,
}: Props) {
  useEffect(() => {
    if (!image) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [image, onClose]);

  const open = !!image;

  const eyebrow =
    image && image.category
      ? overlayConfig.frameDetailLabel
        ? `${image.category} — ${overlayConfig.frameDetailLabel}`
        : image.category
      : "";

  const handleAddToCart = () => {
    if (!image) return;
    if (onAddToCart) {
      onAddToCart(image);
    } else {
      console.log("Add to cart:", image.title);
    }
  };

  const handleOrderNow = () => {
    if (!image) return;
    if (onOrderNow) {
      onOrderNow(image);
    } else {
      console.log("Order now:", image.title);
    }
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(10, 10, 10, 0.94)",
        backdropFilter: "blur(6px)",
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "64px",
        opacity: open ? 1 : 0,
        pointerEvents: open ? "auto" : "none",
        transition: "opacity 0.35s ease",
      }}
    >
      {/* Close button, fixed top-right of the overlay */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        aria-label="Close"
        style={{
          position: "fixed",
          top: "96px",
          right: "32px",
          zIndex: 101,
          width: "44px",
          height: "44px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "50%",
          background: "rgba(255,255,255,0.06)",
          border: "1px solid rgba(255,255,255,0.25)",
          cursor: "pointer",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          transition: "background 0.2s ease, border-color 0.2s ease, opacity 0.35s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "rgba(255,255,255,0.14)";
          e.currentTarget.style.borderColor = "rgba(255,255,255,0.5)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "rgba(255,255,255,0.06)";
          e.currentTarget.style.borderColor = "rgba(255,255,255,0.25)";
        }}
      >
        <X size={20} color="#ffffff" strokeWidth={1.5} />
      </button>

      {image && (
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1.4fr) minmax(320px, 0.9fr)",
            gap: "56px",
            maxWidth: "1520px",
            width: "100%",
            maxHeight: "100%",
            alignItems: "center",
            transform: open ? "scale(1)" : "scale(0.98)",
            transition: "transform 0.35s ease",
          }}
        >
          {/* Image */}
          <div
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              maxHeight: "calc(100vh - 128px)",
            }}
          >
            <img
              src={image.src}
              alt={image.title}
              style={{
                display: "block",
                maxWidth: "100%",
                maxHeight: "calc(100vh - 128px)",
                objectFit: "contain",
                boxShadow: "0 40px 100px rgba(0,0,0,0.5)",
              }}
            />
          </div>

          {/* Text panel */}
          <div
            style={{
              color: "#ffffff",
              fontFamily: "system-ui, -apple-system, sans-serif",
              display: "flex",
              flexDirection: "column",
              gap: "24px",
              maxHeight: "calc(100vh - 128px)",
              overflow: "auto",
            }}
          >
            {eyebrow && (
              <p
                style={{
                  fontSize: "11px",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  opacity: 0.55,
                  margin: 0,
                }}
              >
                {eyebrow}
              </p>
            )}

            {image.title && (
              <h2
                style={{
                  fontFamily: "'Times New Roman', serif",
                  fontSize: "clamp(28px, 2.6vw, 40px)",
                  fontWeight: 400,
                  lineHeight: 1.15,
                  letterSpacing: "-0.01em",
                  margin: 0,
                }}
              >
                {image.title}
              </h2>
            )}

            {image.description && (
              <p
                style={{
                  fontFamily: "'Times New Roman', serif",
                  fontSize: "18px",
                  lineHeight: 1.65,
                  color: "rgba(255,255,255,0.85)",
                  margin: 0,
                }}
              >
                {image.description}
              </p>
            )}

            {(overlayConfig.priceLabel ||
              overlayConfig.seriesLabel ||
              image.price) && (
              <div
                style={{
                  marginTop: "8px",
                  paddingTop: "20px",
                  borderTop: "1px solid rgba(255,255,255,0.15)",
                  display: "grid",
                  gridTemplateColumns: "110px 1fr",
                  rowGap: "8px",
                  fontSize: "13px",
                  opacity: 0.75,
                }}
              >
                {image.price !== undefined && (
                  <>
                    <span style={{ opacity: 0.6 }}>
                      {overlayConfig.priceLabel || "Price"}
                    </span>
                    <span>{formatPrice(image.price)}</span>
                  </>
                )}
                {overlayConfig.seriesLabel && (
                  <>
                    <span style={{ opacity: 0.6 }}>
                      {overlayConfig.seriesLabel}
                    </span>
                    <span>{image.title.split(" — ")[0]}</span>
                  </>
                )}
              </div>
            )}

            {/* Add to Cart / Order Now — replaces the old text close button */}
            <div
              style={{
                display: "flex",
                gap: "12px",
                marginTop: "16px",
                flexWrap: "wrap",
              }}
            >
              <button
                onClick={handleAddToCart}
                style={{
                  flex: "1 1 auto",
                  background: "transparent",
                  color: "#fff",
                  border: "1px solid rgba(255,255,255,0.35)",
                  padding: "13px 22px",
                  fontFamily: "system-ui, -apple-system, sans-serif",
                  fontSize: "13px",
                  letterSpacing: "0.04em",
                  cursor: "pointer",
                  transition: "background 0.2s ease, border-color 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.08)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.6)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.35)";
                }}
              >
                Add to Cart
              </button>

              <button
                onClick={handleOrderNow}
                style={{
                  flex: "1 1 auto",
                  background: "#ffffff",
                  color: "#0a0a0a",
                  border: "1px solid #ffffff",
                  padding: "13px 22px",
                  fontFamily: "system-ui, -apple-system, sans-serif",
                  fontSize: "13px",
                  letterSpacing: "0.04em",
                  fontWeight: 500,
                  cursor: "pointer",
                  transition: "background 0.2s ease, opacity 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = "0.85";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = "1";
                }}
              >
                Order Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}