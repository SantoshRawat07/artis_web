export interface SiteConfig {
  language: string;
  brandName: string;
  copyright: string;
}

export interface NavigationConfig {
  infoLinkLabel: string;
}

export interface ContactEntry {
  label: string;
  value: string;
  href?: string;
}

export interface ServiceItem {
  title: string;
  description: string;
}

export interface InfoPageConfig {
  backLinkLabel: string;
  eyebrow: string;
  title: string;
  paragraphs: string[];
  contactLabel: string;
  contactEntries: ContactEntry[];
  servicesLabel: string;
  services: ServiceItem[];
}

export interface OverlayConfig {
  frameDetailLabel: string;
  priceLabel: string;
  seriesLabel: string;
  closeLabel: string;
}

export interface ImageItem {
  src: string;
  category: string;
  title: string;
  price?: number;
  description: string;
}

export interface GalleryConfig {
  images: ImageItem[];
}

export const siteConfig: SiteConfig = {
  language: "en",
  brandName: "NepaKanvas",
  copyright: "© 2025 NepaKanvas",
};

export const navigationConfig: NavigationConfig = {
  infoLinkLabel: "Info",
};

export const infoPageConfig: InfoPageConfig = {
  backLinkLabel: "Back",
  eyebrow: "About — Est. 2025, Kathmandu",
  title: "Where ideas becomes arts",
  paragraphs: [
    "NepaKanvas was founded in 2025 as a studio for people who want art that feels personal painted by hand, made to order, and built around the moment it's meant to mark.",
    "We work across canvas portraiture, wall paintings for homes and businesses, and live wedding painting, where a couple's first dance or ceremony is captured on canvas in real time as the event unfolds. Alongside our commissioned work, we run art classes for students who want to learn to paint, from first brushstrokes to a finished canvas.",
    "Every piece is custom sent to us as a brief, a photo, or just an idea, and returned as something original.",
  ],
  contactLabel: "Contact",
  contactEntries: [
    {
      label: "Email",
      value: "hello@nepakanvas.com",
      href: "mailto:hello@nepakanvas.com",
    },
    {
      label: "Instagram",
      value: "@nepakanvas",
      href: "https://instagram.com/nepakanvas",
    },
    {
      label: "Studio",
      value: "Kathmandu, Nepal\nOpen Sun–Fri, 10am–6pm",
    },
    {
      label: "Phone",
      value: "+977 98-78383787",
      href: "tel:+9779878383787",
    },
  ],
  servicesLabel: "What We Offer",
  services: [
    {
      title: "Canvas Portraits",
      description: "Custom hand-painted portraits from your photos.",
    },
    {
      title: "Wall Painting",
      description: "Murals and painted feature walls for homes and businesses.",
    },
    {
      title: "Live Wedding Painting",
      description: "Your ceremony or first dance, painted live on the day.",
    },
    {
      title: "Custom Orders",
      description: "Any idea, brief, or reference turned into an original piece.",
    },
    {
      title: "Art Classes",
      description: "Painting classes for students, from beginner to advanced.",
    },
  ],
};

export const overlayConfig: OverlayConfig = {
  frameDetailLabel: "Artwork Detail",
  priceLabel: "Price",
  seriesLabel: "Series",
  closeLabel: "Close",
};

export const galleryConfig: GalleryConfig = {
  images: [
    {
      src: "/images/balen.webp",
      category: "Portrait",
      price: 2500,
      title: "Balen Pm of Nepal — No. 01",
      description: "A powerful abstract composition where thick impasto strokes of crimson and deep blue intertwine with gold leaf accents. The artist builds texture through layers, creating a sense of movement that shifts with the viewer's perspective.",
    },
    {
      src: "/images/canvas.webp",
      category: "Portrait",
      price: 2500,
      title: "Canvas Portrait — No. 02",
      description: "A striking black and white portrait capturing the quiet concentration of a master woodworker in his studio. The dramatic side lighting reveals every line of dedication etched into his hands and face.",
    },
    {
      src: "/images/family.webp",
      category: "Portrait",
      price: 2500,
      title: "Family Portrait Canvas — No. 03",
      description: "A minimalist bronze sculpture exploring the human condition through a seated figure in quiet reflection. The polished surface catches and plays with gallery light, inviting viewers to circle and discover new angles.",
    },
    {
      src: "/images/person.webp",
      category: "Portrait",
      price: 2500,
      title: "Singer: Portrait — No. 04",
      description: "An impressionist homage to the lavender fields of southern France, painted with bold palette knife strokes and a warm golden hour palette. The artist captures the fleeting magic of sunset over endless rows of violet.",
    },
    {
      src: "/images/buddha.webp",
      category: "Portrait",
      price: 2500,
      title: "Buddha Portrait — No. 05",
      description: "A large-scale mixed media work combining found fabric, acrylic, and collage elements in an earthy composition. Each fragment carries its own history, stitched and layered into a cohesive meditation on memory and place.",
    },
    {
      src: "/images/portrait.webp",
      category: "Portrait",
      price: 2500,
      title: "A girl Portrait — No. 06",
      description: "A delicate watercolor study of cherry blossoms on handmade Japanese paper. The artist employs traditional sumi-e techniques with a contemporary sensibility, letting the pigment bloom and fade like the flowers themselves.",
    },
    {
      src: "/images/art_07.jpg",
      category: "Still Life",
      price: 2500,
      title: "Dutch Memories — No. 07",
      description: "A modern still life photograph echoing the Dutch Golden Age masters. Antique ceramic vessels hold dried hydrangeas against deep shadow, creating a meditation on beauty in impermanence and the passage of time.",
    },
    {
      src: "/images/art_08.jpg",
      category: "Street Art",
      price: 2500,
      title: "Urban Legends — No. 08",
      description: "A vibrant documentation of street art culture, capturing a bold mural that transforms an urban brick wall into a canvas of color and commentary. Pop imagery and graffiti typography collide in this celebration of public art.",
    },
    {
      src: "/images/art_09.jpg",
      category: "Surrealism",
      price: 2500,
      title: "Temporal Drift — No. 09",
      description: "A surrealist oil painting that bends reality with a melting clock draped over a twisted tree branch. The dreamlike desert landscape and swirling sky invite contemplation on the fluid, subjective nature of time itself.",
    },
    {
      src: "/images/art_10.jpg",
      category: "Photography",
      price: 2500,
      title: "After the Performance — No. 10",
      description: "An intimate photograph of worn pointe shoes resting on a wooden studio floor, bathed in soft natural light. The image speaks to the dedication behind grace — countless hours of practice distilled into a quiet, poetic moment.",
    },
    {
      src: "/images/art_11.jpg",
      category: "Abstract",
      price: 2500,
      title: "Gesture in Black — No. 11",
      description: "A monumental abstract expressionist canvas dominated by sweeping black and white gestural marks on raw linen. The artist's entire body was engaged in creating these bold, calligraphic strokes that seem to dance across the surface.",
    },
    {
      src: "/images/art_12.jpg",
      category: "Drawing",
      price: 2500,
      title: "The Reaching Hand — No. 12",
      description: "A masterful charcoal study of a human hand reaching upward, rendered with Renaissance precision. The dramatic chiaroscuro lighting and smudged shadows create a powerful sense of yearning and human aspiration.",
    },
    {
      src: "/images/art_13.jpg",
      category: "Pop Art",
      price: 2500,
      title: "Kiss the Stars — No. 13",
      description: "A bold pop art silkscreen print featuring repeating motifs of red lips and golden stars against electric blue. The work pays homage to the graphic power of advertising while subverting it into fine art commentary.",
    },
    {
      src: "/images/art_14.jpg",
      category: "Ink Painting",
      price: 2500,
      title: "Misty Peaks — No. 14",
      description: "A serene Japanese ink wash painting capturing the ethereal beauty of mountains shrouded in morning mist. A lone pine tree clings to the cliffside, embodying resilience and the timeless dialogue between nature and the void.",
    },
    {
      src: "/images/art_15.jpg",
      category: "Ceramics",
      price: 2500,
      title: "Earth Forms — No. 15",
      description: "A collection of contemporary ceramic vessels exploring organic shapes and the beauty of imperfection. The matte white and terracotta surfaces, some repaired with gold kintsugi lines, celebrate the wabi-sabi philosophy.",
    },
    {
      src: "/images/art_16.jpg",
      category: "Photography",
      price: 2500,
      title: "Into the Mist — No. 16",
      description: "A cinematic fine art photograph of a solitary figure walking through a fog-laden forest, illuminated by golden light rays piercing the canopy. The image captures the profound beauty of solitude and nature's quiet drama.",
    },
    {
      src: "/images/art_17.jpg",
      category: "Glass Art",
      price: 2500,
      title: "Peacock Garden — No. 17",
      description: "A stunning Art Nouveau stained glass window featuring peacock feathers and iris flowers in jewel-toned glass. The intricate lead lines and luminous colors create a mesmerizing interplay of light and craftsmanship.",
    },
    {
      src: "/images/art_18.jpg",
      category: "Portrait",
      price: 2500,
      title: "Flora — No. 18",
      description: "A contemporary portrait painting of a young woman adorned with an abundance of wildflowers woven through her hair. The classical oil technique meets modern vibrancy in this celebration of natural beauty and feminine strength.",
    },
    {
      src: "/images/art_19.jpg",
      category: "Photography",
      price: 2500,
      title: "Spiral Ascent — No. 19",
      description: "A dramatic black and white architectural study of a spiral staircase shot from below. The geometric patterns and strong tonal contrast create a hypnotic visual rhythm that draws the eye upward into the light.",
    },
    {
      src: "/images/art_20.jpg",
      category: "Expressionism",
      price: 2500,
      title: "Inner Fire — No. 20",
      description: "An intensely emotional expressionist self-portrait built from thick impasto strokes in fiery orange and cool teal. The raw, gestural application of paint conveys a powerful psychological state that resonates beyond the canvas.",
    },
    {
      src: "/images/art_21.jpg",
      category: "Glass Art",
      price: 2500,
      title: "Aqua Serpent — No. 21",
      description: "A delicate blown glass sculpture in the form of an organic, twisting sea creature. Translucent aqua glass with trapped air bubbles catches the spotlight, creating an otherworldly glow that shifts as viewers move around it.",
    },
    {
      src: "/images/art_22.jpg",
      category: "Photography",
      price: 2500,
      title: "Botanical Impressions — No. 22",
      description: "A cyanotype photographic print featuring the ghostly white silhouettes of ferns and leaves against a deep Prussian blue background. This alternative process creates a timeless botanical record that bridges science and art.",
    },
    {
      src: "/images/art_23.jpg",
      category: "Abstract",
      price: 2500,
      title: "Concentric Dreams — No. 23",
      description: "A large-scale geometric abstract painting inspired by spiritual symbolism, featuring nested circles and triangles in warm earth tones. The precise mathematical composition creates a meditative focal point that seems to pulse with energy.",
    },
    {
      src: "/images/art_24.jpg",
      category: "Sculpture",
      price: 2500,
      title: "Emerging Form — No. 24",
      description: "A documentary photograph capturing the intimate process of marble sculpture, where chisel meets stone and a face gradually emerges from the raw block. The flying dust and focused hands reveal art as an act of revelation.",
    },
  ],
};