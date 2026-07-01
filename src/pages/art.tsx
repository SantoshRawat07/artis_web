import { useState } from "react";
import PageChrome from "../components/sections/pagecrome";
import ImageDetailOverlay from "@/components/ImageDetailOverlay";
import type { ImageItem } from "@/config";
import { galleryConfig } from "@/config";
import { formatPrice } from "@/lib/format";

export default function Arts() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const images = galleryConfig.images;

  const handleAddToCart = (image: ImageItem) => {
    console.log("Add to cart:", image.title);
  };

  const handleOrderNow = (image: ImageItem) => {
    console.log("Order now:", image.title);
  };

  return (
    <PageChrome>
      <div>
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
          Gallery
        </p>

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
          Arts
        </h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "48px 32px",
          }}
        >
          {images.map((image, i) => (
            <div
              key={image.src}
              style={{ display: "flex", flexDirection: "column", gap: "14px" }}
            >
              <div
                onClick={() => setSelectedIdx(i)}
                style={{
                  cursor: "pointer",
                  overflow: "hidden",
                  aspectRatio: "4 / 5",
                  background: "#f2f2f2",
                }}
              >
                <img
                  src={image.src}
                  alt={image.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    transition: "transform 0.6s ease",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.transform = "scale(1.045)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.transform = "scale(1)")
                  }
                />
              </div>

              <div>
                {image.category && (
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
                    {image.category}
                  </p>
                )}
                <h3
                  style={{
                    fontFamily: "'Times New Roman', serif",
                    fontWeight: 400,
                    fontSize: "19px",
                    lineHeight: 1.3,
                    margin: "0 0 4px",
                  }}
                >
                  {image.title}
                </h3>
                {image.price !== undefined && (
                  <p
                    style={{
                      fontFamily: "system-ui, -apple-system, sans-serif",
                      fontSize: "14px",
                      color: "rgba(0,0,0,0.65)",
                      margin: 0,
                    }}
                  >
                    {formatPrice(image.price)}
                  </p>
                )}
              </div>

              <div style={{ display: "flex", gap: "8px", marginTop: "2px" }}>
                <button
                  onClick={() => handleAddToCart(image)}
                  style={{
                    flex: "1 1 auto",
                    background: "transparent",
                    color: "#000000",
                    border: "1px solid rgba(0,0,0,0.3)",
                    padding: "10px 14px",
                    fontFamily: "system-ui, -apple-system, sans-serif",
                    fontSize: "12px",
                    letterSpacing: "0.03em",
                    cursor: "pointer",
                    transition: "background 0.2s ease, border-color 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "rgba(0,0,0,0.05)";
                    e.currentTarget.style.borderColor = "rgba(0,0,0,0.55)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.borderColor = "rgba(0,0,0,0.3)";
                  }}
                >
                  Add to Cart
                </button>
                <button
                  onClick={() => handleOrderNow(image)}
                  style={{
                    flex: "1 1 auto",
                    background: "#000000",
                    color: "#ffffff",
                    border: "1px solid #000000",
                    padding: "10px 14px",
                    fontFamily: "system-ui, -apple-system, sans-serif",
                    fontSize: "12px",
                    letterSpacing: "0.03em",
                    fontWeight: 500,
                    cursor: "pointer",
                    transition: "opacity 0.2s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                >
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ImageDetailOverlay
        image={selectedIdx !== null ? images[selectedIdx] : null}
        onClose={() => setSelectedIdx(null)}
        onAddToCart={handleAddToCart}
        onOrderNow={handleOrderNow}
      />
    </PageChrome>
  );
}