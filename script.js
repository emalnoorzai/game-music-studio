/**
 * SOLIS & STEEP — 2.5D Cinematic Product Showcase
 * Edit BRAND and PRODUCTS below to customize text, colors, and /assets paths.
 */

const BRAND = {
  name: "SOLIS & STEEP",
  tagline: "Crafted to float. Poured to pause."
};

const SIZE_MODIFIERS = {
  12: -0.5,
  16: 0,
  20: 0.75
};

/**
 * Each product specifies:
 * - Transparent hero cutout image (`heroImage`)
 * - Radial splash/ribbon asset behind product (`splashImage`)
 * - Background depth-plane sprites (smaller, softer, slightly blurred)
 * - Foreground depth-plane sprites (larger, sharper, edge-framing parallax)
 *
 * Sprite fallback `kind` generates a transparent SVG silhouette ONLY if the PNG/WebP
 * file is not found inside ./assets/.
 */
const PRODUCTS = [
  {
    id: "matcha",
    number: "01",
    category: "01 · Iced Matcha Latte",
    name: "Matcha Ritual",
    shortName: "Matcha",
    oversizedWord: "MATCHA",
    price: 6.25,
    headline: "Find your green moment.",
    subheadline: "Ceremonial Uji matcha over velvety oat milk.",
    description:
      "Whisked to order from shade-grown spring leaves and poured across crystal ice for a crisp, umami-rich finish.",
    cardNote: "Shade-grown Uji tea · silky oat milk · honey mist",
    tags: ["Uji Ceremonial", "Oat Milk", "Wild Honey"],
    metrics: { Body: 76, Sweetness: 38, Caffeine: 68 },
    palette: {
      primary: "#2F5D3A",
      secondary: "#1B3B24",
      accent: "#B5E48C",
      text: "#F5F7F2"
    },
    cupVisual: { liquidTop: "#7BB661", liquidBottom: "#2D5A36", milkColor: "#F1F5EC", foamColor: "#E4F2D8" },
    heroImage: "./assets/matcha-cup.png",
    splashImage: "./assets/matcha-powder-splash.png",
    splashKind: "splash",
    bgSprites: [
      { src: "./assets/matcha-powder-splash.png", kind: "splash", alt: "Matcha splash", x: "37%", y: "23%", size: 120, rotate: -18, blur: 3, opacity: 0.58, depth: 15, dur: 8.5, delay: -1 },
      { src: "./assets/ice-cube-soft.png", kind: "ice", alt: "Floating ice cube", x: "61%", y: "34%", size: 96, rotate: 22, blur: 2.5, opacity: 0.72, depth: 18, dur: 7.2, delay: -2.4 },
      { src: "./assets/matcha-leaf-2.png", kind: "leaf", alt: "Tea leaf", x: "38%", y: "67%", size: 88, rotate: -34, blur: 2.8, opacity: 0.65, depth: 14, dur: 9.0, delay: -3.2 },
      { src: "./assets/foam-swirl.png", kind: "foam", alt: "Foam swirl", x: "63%", y: "62%", size: 108, rotate: 12, blur: 3.4, opacity: 0.5, depth: 12, dur: 10.2, delay: -0.5 }
    ],
    fgSprites: [
      { src: "./assets/matcha-leaf-1.png", kind: "leaf", alt: "Fresh matcha leaf", x: "32%", y: "18%", size: 128, rotate: 24, opacity: 0.96, depth: 44, dur: 6.2, delay: -0.8 },
      { src: "./assets/ice-cube-sharp.png", kind: "ice", alt: "Crystal ice cube", x: "69%", y: "20%", size: 118, rotate: -16, opacity: 0.95, depth: 52, dur: 5.8, delay: -2.0 },
      { src: "./assets/matcha-leaf-2.png", kind: "leaf", alt: "Green tea leaf", x: "67%", y: "74%", size: 142, rotate: -28, opacity: 0.98, depth: 58, dur: 6.8, delay: -1.4 }
    ]
  },
  {
    id: "caramel",
    number: "02",
    category: "02 · Iced Caramel Coffee",
    name: "Caramel Cloud",
    shortName: "Caramel",
    oversizedWord: "CARAMEL",
    price: 6.5,
    headline: "Sweet. Swirls. Bold.",
    subheadline: "Slow-pulled espresso draped in burnt sugar cream.",
    description:
      "Double ristretto folded into cold milk, amber sea-salt caramel ribbons, and a whipped mascarpone cold foam.",
    cardNote: "Amber caramel · double ristretto · sea salt foam",
    tags: ["Double Ristretto", "Burnt Caramel", "Sea Salt"],
    metrics: { Body: 84, Sweetness: 66, Caffeine: 82 },
    palette: {
      primary: "#8C4A1E",
      secondary: "#2A160B",
      accent: "#F2B26B",
      text: "#FFF5EB"
    },
    cupVisual: { liquidTop: "#C67E3E", liquidBottom: "#4D2610", milkColor: "#F9E7D2", foamColor: "#FFF2E2" },
    heroImage: "./assets/caramel-cup.png",
    splashImage: "./assets/caramel-cream-splash.png",
    splashKind: "ribbon",
    bgSprites: [
      { src: "./assets/coffee-bean-2.png", kind: "bean", alt: "Roasted coffee bean", x: "38%", y: "21%", size: 80, rotate: -28, blur: 2.5, opacity: 0.72, depth: 16, dur: 8.2, delay: -1.2 },
      { src: "./assets/caramel-cream-splash.png", kind: "splash", alt: "Cream splash", x: "62%", y: "31%", size: 122, rotate: 16, blur: 3, opacity: 0.56, depth: 14, dur: 9.4, delay: -2.1 },
      { src: "./assets/ice-cube-soft.png", kind: "ice", alt: "Ice cube", x: "37%", y: "66%", size: 96, rotate: 14, blur: 2.8, opacity: 0.68, depth: 17, dur: 7.5, delay: -3.0 }
    ],
    fgSprites: [
      { src: "./assets/caramel-ribbon.png", kind: "ribbon", alt: "Caramel swirl ribbon", x: "31%", y: "19%", size: 145, rotate: -14, opacity: 0.94, depth: 46, dur: 6.4, delay: -0.6 },
      { src: "./assets/coffee-bean-1.png", kind: "bean", alt: "Single-origin bean", x: "68%", y: "18%", size: 98, rotate: 32, opacity: 0.98, depth: 56, dur: 5.5, delay: -1.8 },
      { src: "./assets/ice-cube-sharp.png", kind: "ice", alt: "Crystal ice cube", x: "67%", y: "75%", size: 126, rotate: -20, opacity: 0.95, depth: 54, dur: 6.7, delay: -2.6 }
    ]
  },
  {
    id: "berry",
    number: "03",
    category: "03 · Iced Hibiscus Berry",
    name: "Velvet Berry",
    shortName: "Berry",
    oversizedWord: "BERRY",
    price: 5.95,
    headline: "Tart bloom. Cool velvet.",
    subheadline: "Crushed wild berries steeped in ruby hibiscus.",
    description:
      "Bright raspberry and blackberry purée layered over chilled floral hibiscus tea and bruised garden mint.",
    cardNote: "Ruby hibiscus · blackberry purée · garden mint",
    tags: ["Wild Blackberry", "Hibiscus", "Fresh Mint"],
    metrics: { Body: 56, Sweetness: 54, Caffeine: 0 },
    palette: {
      primary: "#6E1F3A",
      secondary: "#260914",
      accent: "#F59AB8",
      text: "#FFF3F7"
    },
    cupVisual: { liquidTop: "#C7406B", liquidBottom: "#5A122C", milkColor: "#FBDCE7", foamColor: "#FFE9F0" },
    heroImage: "./assets/berry-cup.png",
    splashImage: "./assets/berry-splash.png",
    splashKind: "splash",
    bgSprites: [
      { src: "./assets/hibiscus-petal.png", kind: "flower", alt: "Hibiscus petal", x: "37%", y: "24%", size: 96, rotate: -22, blur: 2.6, opacity: 0.72, depth: 15, dur: 8.6, delay: -0.9 },
      { src: "./assets/ice-cube-soft.png", kind: "ice", alt: "Ice cube", x: "62%", y: "36%", size: 92, rotate: 28, blur: 2.5, opacity: 0.65, depth: 17, dur: 7.4, delay: -2.7 },
      { src: "./assets/berry-splash.png", kind: "splash", alt: "Berry splash", x: "38%", y: "68%", size: 112, rotate: 14, blur: 3.2, opacity: 0.56, depth: 13, dur: 9.2, delay: -1.6 }
    ],
    fgSprites: [
      { src: "./assets/blackberry.png", kind: "berry", alt: "Fresh blackberry", x: "33%", y: "18%", size: 108, rotate: -18, opacity: 0.98, depth: 50, dur: 6.0, delay: -1.2 },
      { src: "./assets/raspberry.png", kind: "berry", alt: "Wild raspberry", x: "68%", y: "21%", size: 102, rotate: 22, opacity: 0.98, depth: 54, dur: 5.7, delay: -2.3 },
      { src: "./assets/mint-leaf.png", kind: "leaf", alt: "Garden mint sprig", x: "66%", y: "74%", size: 136, rotate: 16, opacity: 0.96, depth: 58, dur: 6.9, delay: -0.7 }
    ]
  },
  {
    id: "mocha",
    number: "04",
    category: "04 · Cold Brew Mocha",
    name: "Dark Mocha Reserve",
    shortName: "Mocha",
    oversizedWord: "MOCHA",
    price: 6.75,
    headline: "Deep roast. Silken finish.",
    subheadline: "72% dark cacao melted into 18-hour cold brew.",
    description:
      "Single-origin Ethiopian cold brew finished with stone-ground bittersweet chocolate and smoked cocoa nibs.",
    cardNote: "72% dark cacao · 18-hr cold brew · smoked nibs",
    tags: ["72% Dark Cacao", "Cold Brew", "Cocoa Nibs"],
    metrics: { Body: 94, Sweetness: 44, Caffeine: 90 },
    palette: {
      primary: "#42271B",
      secondary: "#170C07",
      accent: "#D7A778",
      text: "#FBF3EC"
    },
    cupVisual: { liquidTop: "#7B4E37", liquidBottom: "#26120A", milkColor: "#ECD9CA", foamColor: "#F5E9DE" },
    heroImage: "./assets/mocha-cup.png",
    splashImage: "./assets/cocoa-splash.png",
    splashKind: "ribbon",
    bgSprites: [
      { src: "./assets/cocoa-splash.png", kind: "splash", alt: "Cocoa splash", x: "38%", y: "22%", size: 118, rotate: 14, blur: 3, opacity: 0.58, depth: 15, dur: 8.8, delay: -1.4 },
      { src: "./assets/coffee-bean-2.png", kind: "bean", alt: "Coffee bean", x: "61%", y: "33%", size: 84, rotate: -30, blur: 2.5, opacity: 0.72, depth: 17, dur: 7.8, delay: -2.2 },
      { src: "./assets/ice-cube-soft.png", kind: "ice", alt: "Ice cube", x: "38%", y: "67%", size: 96, rotate: -14, blur: 2.6, opacity: 0.65, depth: 14, dur: 9.0, delay: -3.1 }
    ],
    fgSprites: [
      { src: "./assets/chocolate-shard.png", kind: "chocolate", alt: "Dark chocolate shard", x: "32%", y: "19%", size: 132, rotate: -22, opacity: 0.96, depth: 48, dur: 6.3, delay: -0.9 },
      { src: "./assets/coffee-bean-1.png", kind: "bean", alt: "Espresso bean", x: "68%", y: "19%", size: 96, rotate: 28, opacity: 0.98, depth: 56, dur: 5.9, delay: -1.7 },
      { src: "./assets/cocoa-nib.png", kind: "chocolate", alt: "Roasted cocoa nib", x: "67%", y: "74%", size: 122, rotate: 18, opacity: 0.96, depth: 52, dur: 6.6, delay: -2.5 }
    ]
  },
  {
    id: "yuzu",
    number: "05",
    category: "05 · Sparkling Citrus Brew",
    name: "Yuzu Honey Tonic",
    shortName: "Yuzu",
    oversizedWord: "YUZU",
    price: 6.1,
    headline: "Bright zest. Crisp spark.",
    subheadline: "Cold-pressed Japanese yuzu kissed with wildflower honey.",
    description:
      "Aromatic citrus wheels and botanical tonic fizz over blonde espresso notes and aromatic fresh rosemary.",
    cardNote: "Pressed yuzu · botanical tonic · fresh rosemary",
    tags: ["Japanese Yuzu", "Raw Honey", "Rosemary"],
    metrics: { Body: 46, Sweetness: 48, Caffeine: 42 },
    palette: {
      primary: "#7C5B12",
      secondary: "#241A04",
      accent: "#F6DC69",
      text: "#FFFDF0"
    },
    cupVisual: { liquidTop: "#F2C94C", liquidBottom: "#9A6E10", milkColor: "#FFF5C7", foamColor: "#FFFCE8" },
    heroImage: "./assets/yuzu-cup.png",
    splashImage: "./assets/citrus-splash.png",
    splashKind: "splash",
    bgSprites: [
      { src: "./assets/tonic-bubbles.png", kind: "spark", alt: "Sparkling bubbles", x: "37%", y: "24%", size: 112, rotate: 8, blur: 2.2, opacity: 0.65, depth: 18, dur: 7.2, delay: -0.7 },
      { src: "./assets/ice-cube-soft.png", kind: "ice", alt: "Ice cube", x: "62%", y: "34%", size: 96, rotate: 24, blur: 2.6, opacity: 0.68, depth: 15, dur: 8.6, delay: -2.1 },
      { src: "./assets/citrus-splash.png", kind: "splash", alt: "Citrus splash", x: "38%", y: "67%", size: 116, rotate: -18, blur: 3, opacity: 0.54, depth: 13, dur: 9.1, delay: -1.5 }
    ],
    fgSprites: [
      { src: "./assets/yuzu-slice.png", kind: "citrus", alt: "Sliced yuzu citrus", x: "32%", y: "19%", size: 134, rotate: -16, opacity: 0.98, depth: 50, dur: 6.1, delay: -1.1 },
      { src: "./assets/ice-cube-sharp.png", kind: "ice", alt: "Crystal ice cube", x: "69%", y: "20%", size: 116, rotate: 18, opacity: 0.95, depth: 55, dur: 5.6, delay: -2.0 },
      { src: "./assets/rosemary-sprig.png", kind: "leaf", alt: "Fresh rosemary sprig", x: "66%", y: "74%", size: 136, rotate: -24, opacity: 0.96, depth: 58, dur: 6.8, delay: -0.9 }
    ]
  },
  {
    id: "ube",
    number: "06",
    category: "06 · Iced Ube Cream Latte",
    name: "Ube Vanilla Silk",
    shortName: "Ube",
    oversizedWord: "UBE",
    price: 6.85,
    headline: "Dreamy root. Cloud cream.",
    subheadline: "Velvety purple yam crowned in Madagascar vanilla foam.",
    description:
      "Naturally sweet roasted ube folded into chilled cream milk with fragrant vanilla bean and velvety micro-foam.",
    cardNote: "Roasted purple yam · vanilla bean · cloud foam",
    tags: ["Purple Yam", "Vanilla Bean", "Cloud Foam"],
    metrics: { Body: 80, Sweetness: 62, Caffeine: 22 },
    palette: {
      primary: "#4B2B6E",
      secondary: "#1B0D2C",
      accent: "#CCA6FF",
      text: "#F7F2FF"
    },
    cupVisual: { liquidTop: "#9B72CF", liquidBottom: "#43226B", milkColor: "#F3EAFF", foamColor: "#FAF5FF" },
    heroImage: "./assets/ube-cup.png",
    splashImage: "./assets/ube-swirl.png",
    splashKind: "ribbon",
    bgSprites: [
      { src: "./assets/vanilla-flower.png", kind: "flower", alt: "Vanilla orchid", x: "37%", y: "23%", size: 102, rotate: -20, blur: 2.8, opacity: 0.68, depth: 15, dur: 8.4, delay: -1.1 },
      { src: "./assets/ice-cube-soft.png", kind: "ice", alt: "Ice cube", x: "62%", y: "34%", size: 94, rotate: 20, blur: 2.5, opacity: 0.66, depth: 17, dur: 7.7, delay: -2.4 },
      { src: "./assets/ube-swirl.png", kind: "ribbon", alt: "Ube cream swirl", x: "38%", y: "67%", size: 118, rotate: 12, blur: 3.1, opacity: 0.56, depth: 13, dur: 9.4, delay: -1.9 }
    ],
    fgSprites: [
      { src: "./assets/vanilla-pod.png", kind: "ribbon", alt: "Madagascar vanilla pod", x: "32%", y: "18%", size: 136, rotate: -14, opacity: 0.96, depth: 48, dur: 6.5, delay: -0.7 },
      { src: "./assets/foam-swirl.png", kind: "foam", alt: "Velvet vanilla foam", x: "68%", y: "20%", size: 120, rotate: 22, opacity: 0.94, depth: 52, dur: 6.0, delay: -1.6 },
      { src: "./assets/ice-cube-sharp.png", kind: "ice", alt: "Crystal ice cube", x: "67%", y: "74%", size: 122, rotate: -18, opacity: 0.95, depth: 56, dur: 6.8, delay: -2.2 }
    ]
  }
];

/* ==========================================================================
   Transparent-Background SVG Fallback Generators
   Used ONLY if a real PNG/WebP file is missing from ./assets/.
   Zero boxes, borders, or solid backgrounds.
   ========================================================================== */

function svgToDataUri(svg) {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function buildCupFallback(product) {
  const { id, palette, cupVisual } = product;
  const gLiquid = `liq-${id}`;
  const gGlass = `gls-${id}`;
  const gFoam = `fom-${id}`;
  return svgToDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 520" fill="none">
    <defs>
      <linearGradient id="${gLiquid}" x1="0" y1="0" x2="0.2" y2="1">
        <stop offset="0%" stop-color="${cupVisual.liquidTop}"/>
        <stop offset="68%" stop-color="${cupVisual.liquidBottom}"/>
        <stop offset="100%" stop-color="${palette.secondary}"/>
      </linearGradient>
      <linearGradient id="${gGlass}" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.34"/>
        <stop offset="28%" stop-color="#ffffff" stop-opacity="0.06"/>
        <stop offset="76%" stop-color="#ffffff" stop-opacity="0.02"/>
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0.22"/>
      </linearGradient>
      <linearGradient id="${gFoam}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${cupVisual.foamColor}"/>
        <stop offset="100%" stop-color="${cupVisual.milkColor}" stop-opacity="0.92"/>
      </linearGradient>
    </defs>

    <!-- Angled Straw -->
    <g transform="rotate(-9 195 140)">
      <rect x="192" y="18" width="16" height="225" rx="8" fill="${palette.accent}"/>
      <rect x="195" y="20" width="5" height="220" rx="2.5" fill="#ffffff" fill-opacity="0.45"/>
    </g>

    <!-- Dome Lid -->
    <path d="M84 146 C84 74, 276 74, 276 146 Z" fill="#ffffff" fill-opacity="0.16" stroke="#ffffff" stroke-opacity="0.35" stroke-width="2"/>
    <ellipse cx="180" cy="146" rx="100" ry="18" fill="#ffffff" fill-opacity="0.22"/>

    <!-- Tapered Clear Cup Outer Silhouette -->
    <path d="M84 148 L276 148 L244 456 C242 476, 118 476, 116 456 Z" fill="#ffffff" fill-opacity="0.08"/>

    <!-- Liquid Fill -->
    <path d="M90 198 C122 184, 152 214, 184 198 C218 182, 246 206, 270 196 L241 452 C239 468, 121 468, 119 452 Z" fill="url(#${gLiquid})"/>

    <!-- Marbled Milk Swirls -->
    <path d="M104 282 C136 254, 168 314, 206 276 C228 254, 244 270, 254 264 L248 320 C220 342, 188 296, 154 334 C132 356, 118 340, 108 342 Z" fill="${cupVisual.milkColor}" fill-opacity="0.42"/>
    <path d="M112 372 C148 352, 178 394, 224 358 L236 404 C194 426, 152 400, 118 412 Z" fill="${cupVisual.milkColor}" fill-opacity="0.26"/>

    <!-- Floating Crystal Ice Cubes inside cup -->
    <rect x="116" y="218" width="44" height="40" rx="9" transform="rotate(-14 138 238)" fill="#ffffff" fill-opacity="0.28" stroke="#ffffff" stroke-opacity="0.5" stroke-width="1.5"/>
    <rect x="188" y="226" width="42" height="38" rx="9" transform="rotate(19 209 245)" fill="#ffffff" fill-opacity="0.25" stroke="#ffffff" stroke-opacity="0.46" stroke-width="1.5"/>
    <rect x="148" y="268" width="38" height="34" rx="8" transform="rotate(9 167 285)" fill="#ffffff" fill-opacity="0.2" stroke="#ffffff" stroke-opacity="0.42" stroke-width="1.5"/>

    <!-- Whipped Cloud / Foam Cap -->
    <path d="M88 152 C110 132, 148 136, 180 132 C214 128, 248 134, 272 152 L270 198 C246 210, 214 188, 180 202 C146 216, 116 190, 90 202 Z" fill="url(#${gFoam})"/>
    <ellipse cx="180" cy="148" rx="92" ry="15" fill="#ffffff" fill-opacity="0.55"/>

    <!-- Glass Highlights & Condensation -->
    <path d="M84 148 L276 148 L244 456 C242 476, 118 476, 116 456 Z" fill="url(#${gGlass})" stroke="#ffffff" stroke-opacity="0.28" stroke-width="1.6"/>
    <path d="M104 166 L128 446" stroke="#ffffff" stroke-opacity="0.38" stroke-width="7" stroke-linecap="round"/>
    <circle cx="222" cy="316" r="4.5" fill="#ffffff" fill-opacity="0.45"/>
    <circle cx="230" cy="332" r="3" fill="#ffffff" fill-opacity="0.38"/>
    <circle cx="144" cy="382" r="3.8" fill="#ffffff" fill-opacity="0.4"/>
    <ellipse cx="180" cy="466" rx="64" ry="8" fill="#000000" fill-opacity="0.22"/>
  </svg>`);
}

function buildSpriteFallback(kind, palette) {
  const { accent, primary, text } = palette;
  const shapes = {
    leaf: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" fill="none">
      <defs><linearGradient id="lf" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${accent}"/><stop offset="100%" stop-color="${primary}"/></linearGradient></defs>
      <path d="M32 142 C28 74, 84 32, 152 34 C148 102, 98 148, 32 142 Z" fill="url(#lf)"/>
      <path d="M34 140 C66 108, 102 76, 146 38" stroke="${text}" stroke-opacity="0.55" stroke-width="3" stroke-linecap="round"/>
      <path d="M68 106 L74 74 M94 84 L120 82 M110 66 L112 46" stroke="${text}" stroke-opacity="0.32" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
    ice: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" fill="none">
      <g transform="rotate(-14 80 80)">
        <rect x="30" y="30" width="100" height="100" rx="22" fill="#ffffff" fill-opacity="0.22" stroke="#ffffff" stroke-opacity="0.62" stroke-width="2.5"/>
        <path d="M44 52 C56 40, 82 40, 102 44 L80 82 L44 68 Z" fill="#ffffff" fill-opacity="0.36"/>
        <path d="M48 112 L112 96" stroke="${accent}" stroke-opacity="0.45" stroke-width="4" stroke-linecap="round"/>
      </g>
    </svg>`,
    bean: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 150" fill="none">
      <defs><radialGradient id="bn" cx="35%" cy="32%" r="70%"><stop offset="0%" stop-color="#8C5835"/><stop offset="70%" stop-color="#3A1D0E"/><stop offset="100%" stop-color="#1A0C05"/></radialGradient></defs>
      <ellipse cx="75" cy="75" rx="44" ry="58" transform="rotate(28 75 75)" fill="url(#bn)"/>
      <path d="M100 32 C76 58, 74 92, 50 118" stroke="#180A04" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="62" cy="54" rx="8" ry="18" transform="rotate(26 62 54)" fill="#ffffff" fill-opacity="0.16"/>
    </svg>`,
    splash: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" fill="none">
      <defs><radialGradient id="sp" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="${accent}" stop-opacity="0.68"/><stop offset="65%" stop-color="${primary}" stop-opacity="0.38"/><stop offset="100%" stop-color="${primary}" stop-opacity="0"/></radialGradient></defs>
      <path d="M74 166 C66 108, 128 52, 198 70 C248 82, 266 138, 250 188 C236 232, 192 260, 140 250 C96 242, 82 206, 74 166 Z" fill="url(#sp)"/>
      <circle cx="54" cy="118" r="14" fill="${accent}" fill-opacity="0.7"/>
      <circle cx="268" cy="108" r="11" fill="${accent}" fill-opacity="0.65"/>
      <circle cx="246" cy="242" r="16" fill="${accent}" fill-opacity="0.58"/>
      <circle cx="88" cy="252" r="9" fill="${text}" fill-opacity="0.48"/>
    </svg>`,
    ribbon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 220" fill="none">
      <defs><linearGradient id="rb" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${accent}"/><stop offset="55%" stop-color="${primary}"/><stop offset="100%" stop-color="${accent}" stop-opacity="0.3"/></linearGradient></defs>
      <path d="M22 156 C64 46, 152 192, 258 64" stroke="url(#rb)" stroke-width="26" stroke-linecap="round"/>
      <path d="M36 144 C78 52, 148 178, 246 70" stroke="${text}" stroke-opacity="0.36" stroke-width="5" stroke-linecap="round"/>
    </svg>`,
    foam: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 180" fill="none">
      <path d="M38 112 C28 84, 62 56, 98 62 C112 34, 160 36, 172 68 C202 74, 206 120, 170 128 C140 144, 82 146, 54 128 C44 124, 40 118, 38 112 Z" fill="${text}" fill-opacity="0.82"/>
      <path d="M62 110 C96 126, 142 124, 166 102" stroke="${accent}" stroke-opacity="0.48" stroke-width="6" stroke-linecap="round"/>
    </svg>`,
    berry: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" fill="none">
      <defs><radialGradient id="br" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="${accent}"/><stop offset="68%" stop-color="${primary}"/><stop offset="100%" stop-color="#1A040C"/></radialGradient></defs>
      <circle cx="80" cy="64" r="24" fill="url(#br)"/>
      <circle cx="60" cy="84" r="22" fill="url(#br)"/>
      <circle cx="100" cy="84" r="22" fill="url(#br)"/>
      <circle cx="70" cy="106" r="20" fill="url(#br)"/>
      <circle cx="92" cy="106" r="20" fill="url(#br)"/>
      <circle cx="80" cy="88" r="18" fill="url(#br)"/>
      <circle cx="56" cy="76" r="5" fill="#ffffff" fill-opacity="0.38"/>
      <circle cx="76" cy="54" r="5.5" fill="#ffffff" fill-opacity="0.42"/>
      <circle cx="96" cy="78" r="4.5" fill="#ffffff" fill-opacity="0.34"/>
    </svg>`,
    flower: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" fill="none">
      <g transform="translate(90 90)">
        <ellipse rx="24" ry="52" transform="rotate(0) translate(0 -32)" fill="${accent}" fill-opacity="0.86"/>
        <ellipse rx="24" ry="52" transform="rotate(72) translate(0 -32)" fill="${accent}" fill-opacity="0.72"/>
        <ellipse rx="24" ry="52" transform="rotate(144) translate(0 -32)" fill="${accent}" fill-opacity="0.82"/>
        <ellipse rx="24" ry="52" transform="rotate(216) translate(0 -32)" fill="${accent}" fill-opacity="0.72"/>
        <ellipse rx="24" ry="52" transform="rotate(288) translate(0 -32)" fill="${accent}" fill-opacity="0.86"/>
        <circle r="16" fill="${primary}"/>
        <circle r="7" fill="${text}" fill-opacity="0.8"/>
      </g>
    </svg>`,
    chocolate: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 160" fill="none">
      <defs><linearGradient id="ch" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#6B3F28"/><stop offset="100%" stop-color="#211008"/></linearGradient></defs>
      <path d="M26 112 L68 24 L154 58 L126 138 Z" fill="url(#ch)"/>
      <path d="M68 24 L94 98 L154 58" fill="#ffffff" fill-opacity="0.09"/>
      <path d="M26 112 L94 98 L126 138" fill="#000000" fill-opacity="0.24"/>
    </svg>`,
    citrus: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" fill="none">
      <circle cx="90" cy="90" r="68" fill="${accent}"/>
      <circle cx="90" cy="90" r="57" fill="#FFF8DC"/>
      <circle cx="90" cy="90" r="50" fill="#F2C94C"/>
      <g stroke="#FFF8DC" stroke-width="5" stroke-linecap="round">
        <line x1="90" y1="36" x2="90" y2="144"/>
        <line x1="36" y1="90" x2="144" y2="90"/>
        <line x1="52" y1="52" x2="128" y2="128"/>
        <line x1="128" y1="52" x2="52" y2="128"/>
      </g>
      <circle cx="90" cy="90" r="8" fill="#FFF8DC"/>
    </svg>`,
    spark: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" fill="none">
      <circle cx="58" cy="116" r="24" fill="${accent}" fill-opacity="0.3" stroke="${text}" stroke-opacity="0.7" stroke-width="2"/>
      <circle cx="116" cy="70" r="32" fill="${accent}" fill-opacity="0.25" stroke="${text}" stroke-opacity="0.75" stroke-width="2"/>
      <circle cx="132" cy="134" r="14" fill="${accent}" fill-opacity="0.45"/>
      <circle cx="46" cy="54" r="12" fill="${text}" fill-opacity="0.55"/>
    </svg>`
  };
  return svgToDataUri(shapes[kind] || shapes.splash);
}

function attachImageWithFallback(img, src, fallbackFactory) {
  img.decoding = "async";
  img.draggable = false;
  img.addEventListener(
    "error",
    () => {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = "1";
      img.src = fallbackFactory();
    },
    { once: true }
  );
  img.src = src;
}

/* ==========================================================================
   Application State & DOM Refs
   ========================================================================== */

const BAG_KEY = "solis_steep_bag_v1";
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const state = {
  index: 0,
  size: 16,
  bgLayerToggle: false,
  transitionToken: 0,
  bag: loadBag(),
  pointer: { tx: 0, ty: 0, cx: 0, cy: 0, raf: null },
  drag: { active: false, startX: 0, startY: 0, pointerId: null }
};

const dom = {};

function cacheDom() {
  dom.hero = document.getElementById("hero");
  dom.bgA = document.getElementById("heroBgA");
  dom.bgB = document.getElementById("heroBgB");
  dom.glowPrimary = document.getElementById("glowPrimary");
  dom.glowAccent = document.getElementById("glowAccent");
  dom.bigWord = document.getElementById("heroBigWord");
  dom.splashSlot = document.getElementById("heroSplashSlot");
  dom.productStage = document.getElementById("heroProductStage");
  dom.spritesBg = document.getElementById("spritesBg");
  dom.spritesFg = document.getElementById("spritesFg");
  dom.infoPanel = document.getElementById("infoPanel");
  dom.category = document.getElementById("itemCategory");
  dom.headline = document.getElementById("itemHeadline");
  dom.subheadline = document.getElementById("itemSubheadline");
  dom.description = document.getElementById("itemDescription");
  dom.tags = document.getElementById("itemTags");
  dom.price = document.getElementById("itemPrice");
  dom.slideCounter = document.getElementById("slideCounter");
  dom.quickList = document.getElementById("quickMenuList");
  dom.tastingProfile = document.getElementById("tastingProfile");
  dom.thumbSwitcher = document.getElementById("thumbSwitcher");
  dom.menuGrid = document.getElementById("menuGrid");
  dom.announcer = document.getElementById("slideAnnouncer");
  dom.siteHeader = document.getElementById("siteHeader");
  dom.preloader = document.getElementById("preloader");
  dom.toast = document.getElementById("toast");
  dom.bagCount = document.getElementById("bagCount");
  dom.bagDrawer = document.getElementById("bagDrawer");
  dom.drawerBackdrop = document.getElementById("drawerBackdrop");
  dom.bagItems = document.getElementById("bagItems");
  dom.bagSubtotal = document.getElementById("bagSubtotal");
}

function formatMoney(amount) {
  return `$${amount.toFixed(2)}`;
}

function getActivePrice(product) {
  return product.price + (SIZE_MODIFIERS[state.size] ?? 0);
}

function loadBag() {
  try {
    const raw = localStorage.getItem(BAG_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveBag() {
  try {
    localStorage.setItem(BAG_KEY, JSON.stringify(state.bag));
  } catch {
    // Storage unavailable in private context
  }
}

let toastTimer = null;
function showToast(msg) {
  dom.toast.textContent = msg;
  dom.toast.classList.add("is-visible");
  dom.toast.setAttribute("aria-hidden", "false");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    dom.toast.classList.remove("is-visible");
    dom.toast.setAttribute("aria-hidden", "true");
  }, 3000);
}

/* ==========================================================================
   Preloader
   ========================================================================== */

function dismissPreloader() {
  if (!dom.preloader || dom.preloader.classList.contains("is-leaving")) return;
  dom.preloader.classList.add("is-leaving");
  document.body.classList.remove("is-preloading");
  setTimeout(() => {
    dom.preloader?.remove();
  }, 820);
}

function initPreloader() {
  const skipBtn = document.getElementById("preloaderSkipBtn");
  skipBtn?.addEventListener("click", dismissPreloader);
  dom.preloader?.addEventListener("click", (e) => {
    if (e.target === dom.preloader) dismissPreloader();
  });

  const delay = prefersReducedMotion ? 160 : 1400;
  setTimeout(dismissPreloader, delay);
}

/* ==========================================================================
   Branding & Static Collections Render
   ========================================================================== */

function applyBranding() {
  document.title = `${BRAND.name} — ${BRAND.tagline}`;
  document.getElementById("preloaderBrand").textContent = BRAND.name;
  document.getElementById("preloaderTagline").textContent = BRAND.tagline;
  document.getElementById("headerBrand").textContent = BRAND.name;
  document.getElementById("footerBrand").textContent = BRAND.name;
  document.getElementById("footerTagline").textContent = BRAND.tagline;
  document.getElementById("footerCopyBrand").textContent = BRAND.name;
  document.getElementById("currentYear").textContent = new Date().getFullYear();
}

function buildQuickMenuAndThumbs() {
  dom.quickList.innerHTML = "";
  dom.thumbSwitcher.innerHTML = "";

  PRODUCTS.forEach((product, idx) => {
    // Right Panel Quick List
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quick-item-btn";
    btn.dataset.index = String(idx);
    btn.innerHTML = `
      <span class="quick-item-btn__left">
        <span class="quick-item-btn__dot" style="background:${product.palette.accent}"></span>
        <span class="quick-item-btn__name">${product.number} · ${product.name}</span>
      </span>
      <span class="quick-item-btn__price">${formatMoney(product.price)}</span>
    `;
    btn.addEventListener("click", () => goToSlide(idx));
    li.appendChild(btn);
    dom.quickList.appendChild(li);

    // Bottom Circular Thumbnail Switcher
    const thumb = document.createElement("button");
    thumb.type = "button";
    thumb.className = "thumb-btn";
    thumb.role = "tab";
    thumb.dataset.index = String(idx);
    thumb.setAttribute("aria-label", `View ${product.name}`);
    thumb.style.setProperty("--thumb-primary", product.palette.primary);
    thumb.style.setProperty("--thumb-secondary", product.palette.secondary);

    const img = document.createElement("img");
    img.alt = product.name;
    attachImageWithFallback(img, product.heroImage, () => buildCupFallback(product));
    thumb.appendChild(img);

    thumb.addEventListener("click", () => goToSlide(idx));
    dom.thumbSwitcher.appendChild(thumb);
  });
}

function buildMenuGrid() {
  dom.menuGrid.innerHTML = "";
  PRODUCTS.forEach((product, idx) => {
    const card = document.createElement("article");
    card.className = "menu-card";
    card.style.setProperty("--card-primary", product.palette.primary);
    card.style.setProperty("--card-secondary", product.palette.secondary);
    card.style.setProperty("--card-accent", product.palette.accent);
    card.style.setProperty("--card-text", product.palette.text);

    card.innerHTML = `
      <span class="menu-card__word" aria-hidden="true">${product.oversizedWord}</span>
      <div class="menu-card__media"></div>
      <div>
        <div class="menu-card__meta">
          <span>${product.number} · ${product.shortName}</span>
          <span>Cold Steep</span>
        </div>
        <h3 class="menu-card__title">${product.name}</h3>
        <p class="menu-card__note">${product.cardNote}</p>
        <div class="menu-card__footer">
          <span class="menu-card__price">${formatMoney(product.price)}</span>
          <button type="button" class="menu-card__btn" data-explore="${idx}">
            Explore &uarr;
          </button>
        </div>
      </div>
    `;

    const mediaImg = document.createElement("img");
    mediaImg.alt = product.name;
    mediaImg.loading = "lazy";
    attachImageWithFallback(mediaImg, product.heroImage, () => buildCupFallback(product));
    card.querySelector(".menu-card__media").appendChild(mediaImg);

    card.querySelector("[data-explore]").addEventListener("click", () => {
      goToSlide(idx);
      dom.hero.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
    });

    dom.menuGrid.appendChild(card);
  });
}

/* ==========================================================================
   Simultaneous 2.5D Slide Transition Engine
   ========================================================================== */

function buildThemeGradient(palette) {
  return `radial-gradient(ellipse 68% 66% at 50% 44%, ${palette.primary} 0%, ${palette.secondary} 74%, #090b0a 100%)`;
}

function updateThemeVars(product) {
  const root = document.documentElement.style;
  root.setProperty("--theme-primary", product.palette.primary);
  root.setProperty("--theme-secondary", product.palette.secondary);
  root.setProperty("--theme-accent", product.palette.accent);
  root.setProperty("--theme-text", product.palette.text);
  root.setProperty("--theme-muted", `color-mix(in srgb, ${product.palette.text} 74%, transparent)`);
  dom.glowPrimary.style.background = product.palette.primary;
  dom.glowAccent.style.background = product.palette.accent;

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute("content", product.palette.secondary);
}

function mountSprites(container, sprites, palette, isForeground, token) {
  // Scatter old sprites outward simultaneously
  container.querySelectorAll(".sprite-img").forEach((img) => {
    img.classList.remove("is-active");
    img.classList.add("is-exiting");
  });

  const oldNodes = Array.from(container.children);
  setTimeout(() => {
    oldNodes.forEach((node) => node.remove());
  }, 440);

  sprites.forEach((sprite, i) => {
    const parallax = document.createElement("div");
    parallax.className = "sprite-parallax";
    parallax.style.setProperty("--sx", sprite.x);
    parallax.style.setProperty("--sy", sprite.y);
    parallax.style.setProperty("--ss", `${sprite.size}px`);
    parallax.style.setProperty("--depth", String(sprite.depth));

    const floater = document.createElement("div");
    floater.className = "sprite-float";
    floater.style.setProperty("--float-dur", `${sprite.dur}s`);
    floater.style.setProperty("--float-delay", `${sprite.delay}s`);

    const img = document.createElement("img");
    img.className = "sprite-img";
    img.alt = sprite.alt;

    // Direction away from viewport center for dynamic radial sweep-in
    const xNum = parseFloat(sprite.x);
    const yNum = parseFloat(sprite.y);
    const enterX = (xNum < 50 ? -1 : 1) * (isForeground ? 90 : 48);
    const enterY = (yNum < 50 ? -1 : 1) * (isForeground ? 60 : 34);

    img.style.setProperty("--rot", `${sprite.rotate}deg`);
    img.style.setProperty("--target-opacity", String(sprite.opacity));
    img.style.setProperty("--enter-x", `${enterX}px`);
    img.style.setProperty("--enter-y", `${enterY}px`);
    img.style.setProperty("--stagger", `${i * 55}ms`);
    if (!isForeground && sprite.blur) {
      img.style.setProperty("--blur", `${sprite.blur}px`);
    }

    attachImageWithFallback(img, sprite.src, () => buildSpriteFallback(sprite.kind, palette));

    floater.appendChild(img);
    parallax.appendChild(floater);
    container.appendChild(parallax);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (token === state.transitionToken) {
          img.classList.add("is-active");
        }
      });
    });
  });
}

function mountSplash(product, token) {
  dom.splashSlot.innerHTML = "";
  const img = document.createElement("img");
  img.className = "hero-splash-img is-entering";
  img.alt = "";
  attachImageWithFallback(img, product.splashImage, () =>
    buildSpriteFallback(product.splashKind || "splash", product.palette)
  );
  dom.splashSlot.appendChild(img);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (token === state.transitionToken) {
        img.classList.remove("is-entering");
        img.classList.add("is-active");
      }
    });
  });
}

function updateTastingProfile(product) {
  dom.tastingProfile.innerHTML = Object.entries(product.metrics)
    .map(
      ([label, value]) => `
        <div class="profile-row">
          <span>${label}</span>
          <div class="profile-track"><span class="profile-fill" style="width:${value}%"></span></div>
        </div>
      `
    )
    .join("");
}

function updateActiveControls(index) {
  dom.slideCounter.textContent = `${String(index + 1).padStart(2, "0")} / ${String(PRODUCTS.length).padStart(2, "0")}`;

  dom.quickList.querySelectorAll(".quick-item-btn").forEach((btn) => {
    btn.classList.toggle("is-active", Number(btn.dataset.index) === index);
  });

  dom.thumbSwitcher.querySelectorAll(".thumb-btn").forEach((btn) => {
    const active = Number(btn.dataset.index) === index;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", String(active));
  });
}

function renderSlide(nextIndex, direction = "next", immediate = false) {
  const product = PRODUCTS[nextIndex];
  const token = ++state.transitionToken;

  // 1. Background crossfade + theme colors
  updateThemeVars(product);
  const incomingBg = state.bgLayerToggle ? dom.bgA : dom.bgB;
  const outgoingBg = state.bgLayerToggle ? dom.bgB : dom.bgA;
  state.bgLayerToggle = !state.bgLayerToggle;
  incomingBg.style.background = buildThemeGradient(product.palette);
  incomingBg.classList.add("is-visible");
  outgoingBg.classList.remove("is-visible");

  // 2. Oversized Background Keyword
  if (immediate) {
    dom.bigWord.textContent = product.oversizedWord;
  } else {
    dom.bigWord.classList.add(direction === "next" ? "is-exiting-next" : "is-exiting-prev");
    setTimeout(() => {
      if (token !== state.transitionToken) return;
      dom.bigWord.textContent = product.oversizedWord;
      dom.bigWord.classList.remove("is-exiting-next", "is-exiting-prev");
      dom.bigWord.classList.add(direction === "next" ? "is-pre-enter-next" : "is-pre-enter-prev");
      // Force layout read so transition triggers reliably
      void dom.bigWord.offsetWidth;
      dom.bigWord.classList.remove("is-pre-enter-next", "is-pre-enter-prev");
    }, 240);
  }

  // 3. Center Hero Product Cutout
  const oldCups = Array.from(dom.productStage.querySelectorAll(".hero-product-img"));
  oldCups.forEach((cup) => {
    cup.classList.remove("is-active");
    cup.classList.add(direction === "next" ? "is-exiting-next" : "is-exiting-prev");
    setTimeout(() => cup.remove(), 840);
  });

  const newCup = document.createElement("img");
  newCup.className = "hero-product-img";
  newCup.alt = `${product.name} — ${product.category}`;
  if (!immediate) {
    newCup.classList.add(direction === "next" ? "is-pre-enter-next" : "is-pre-enter-prev");
  }
  attachImageWithFallback(newCup, product.heroImage, () => buildCupFallback(product));
  dom.productStage.appendChild(newCup);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (token !== state.transitionToken) return;
      newCup.classList.remove("is-pre-enter-next", "is-pre-enter-prev");
      newCup.classList.add("is-active");
    });
  });

  // 4. Splash Halo + Background & Foreground Ingredient Sprites
  mountSplash(product, token);
  mountSprites(dom.spritesBg, product.bgSprites, product.palette, false, token);
  mountSprites(dom.spritesFg, product.fgSprites, product.palette, true, token);

  // 5. Left Info Panel Staggered Reveal
  const populateText = () => {
    dom.category.textContent = product.category;
    dom.headline.textContent = product.headline;
    dom.subheadline.textContent = product.subheadline;
    dom.description.textContent = product.description;
    dom.tags.innerHTML = product.tags.map((t) => `<li>${t}</li>`).join("");
    dom.price.textContent = formatMoney(getActivePrice(product));
    updateTastingProfile(product);
    updateActiveControls(nextIndex);
    dom.announcer.textContent = `Showing ${product.name}, ${product.category}, ${formatMoney(getActivePrice(product))}`;
  };

  if (immediate) {
    populateText();
  } else {
    dom.infoPanel.classList.add("is-updating");
    setTimeout(() => {
      if (token !== state.transitionToken) return;
      populateText();
      dom.infoPanel.classList.remove("is-updating");
    }, 200);
  }
}

function goToSlide(targetIndex, forcedDirection) {
  const len = PRODUCTS.length;
  const normalized = ((targetIndex % len) + len) % len;
  if (normalized === state.index && dom.productStage.children.length > 0) return;

  const direction =
    forcedDirection ||
    (normalized > state.index || (state.index === len - 1 && normalized === 0) ? "next" : "prev");

  state.index = normalized;
  renderSlide(state.index, direction, false);
}

/* ==========================================================================
   Smooth Mouse-Move Parallax (rAF Lerped, Sleeps When Idle)
   ========================================================================== */

function startParallaxLoop() {
  if (prefersReducedMotion) return;

  const step = () => {
    const p = state.pointer;
    p.cx += (p.tx - p.cx) * 0.08;
    p.cy += (p.ty - p.cy) * 0.08;

    dom.hero.style.setProperty("--px", p.cx.toFixed(4));
    dom.hero.style.setProperty("--py", p.cy.toFixed(4));

    const moving = Math.abs(p.tx - p.cx) > 0.001 || Math.abs(p.ty - p.cy) > 0.001;
    p.raf = moving ? requestAnimationFrame(step) : null;
  };

  dom.hero.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const rect = dom.hero.getBoundingClientRect();
    state.pointer.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    state.pointer.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    if (!state.pointer.raf) {
      state.pointer.raf = requestAnimationFrame(step);
    }
  });

  dom.hero.addEventListener("pointerleave", () => {
    state.pointer.tx = 0;
    state.pointer.ty = 0;
    if (!state.pointer.raf) {
      state.pointer.raf = requestAnimationFrame(step);
    }
  });
}

/* ==========================================================================
   Drag / Touch Swipe & Keyboard Navigation
   ========================================================================== */

function initNavigation() {
  document.getElementById("prevSlideBtn").addEventListener("click", () => {
    goToSlide(state.index - 1, "prev");
  });

  document.getElementById("nextSlideBtn").addEventListener("click", () => {
    goToSlide(state.index + 1, "next");
  });

  // Keyboard Arrow Navigation
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (dom.preloader) dismissPreloader();
      if (dom.bagDrawer.classList.contains("is-open")) toggleBag(false);
      return;
    }
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (dom.bagDrawer.classList.contains("is-open")) return;

    if (e.key === "ArrowRight") goToSlide(state.index + 1, "next");
    if (e.key === "ArrowLeft") goToSlide(state.index - 1, "prev");
  });

  // Click/drag swipe on desktop & touch swipe on mobile
  const interactiveSelector = "button, a, input, .info-panel, .right-panel, .hero-bottom-dock";

  dom.hero.addEventListener("pointerdown", (e) => {
    if (e.target.closest(interactiveSelector)) return;
    state.drag = { active: true, startX: e.clientX, startY: e.clientY, pointerId: e.pointerId };
    dom.hero.classList.add("is-dragging");
  });

  dom.hero.addEventListener("pointerup", (e) => {
    if (!state.drag.active || e.pointerId !== state.drag.pointerId) return;
    const dx = e.clientX - state.drag.startX;
    const dy = e.clientY - state.drag.startY;
    state.drag.active = false;
    dom.hero.classList.remove("is-dragging");

    if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      if (dx < 0) goToSlide(state.index + 1, "next");
      else goToSlide(state.index - 1, "prev");
    }
  });

  const cancelDrag = () => {
    state.drag.active = false;
    dom.hero.classList.remove("is-dragging");
  };
  dom.hero.addEventListener("pointercancel", cancelDrag);
  dom.hero.addEventListener("pointerleave", cancelDrag);
}

/* ==========================================================================
   Size Selector, Order Bag & Drops Form
   ========================================================================== */

function initSizeAndBag() {
  document.querySelectorAll(".size-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.size = Number(btn.dataset.size);
      document.querySelectorAll(".size-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      const current = PRODUCTS[state.index];
      dom.price.textContent = formatMoney(getActivePrice(current));
    });
  });

  document.getElementById("addToBagBtn").addEventListener("click", () => {
    const product = PRODUCTS[state.index];
    const key = `${product.id}-${state.size}`;
    const existing = state.bag.find((item) => item.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      state.bag.push({
        key,
        id: product.id,
        name: product.name,
        size: state.size,
        unitPrice: getActivePrice(product),
        qty: 1
      });
    }
    saveBag();
    renderBag();
    showToast(`Added ${product.name} (${state.size} oz) to your order bag.`);
  });

  document.getElementById("bagOpenBtn").addEventListener("click", () => toggleBag(true));
  document.getElementById("bagCloseBtn").addEventListener("click", () => toggleBag(false));
  dom.drawerBackdrop.addEventListener("click", () => toggleBag(false));

  document.getElementById("clearBagBtn").addEventListener("click", () => {
    state.bag = [];
    saveBag();
    renderBag();
  });

  document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (!state.bag.length) {
      showToast("Add a drink to your order bag first.");
      return;
    }
    state.bag = [];
    saveBag();
    renderBag();
    toggleBag(false);
    showToast("Demo order received — crafting your pour shortly.");
  });

  document.getElementById("dropForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("dropEmail");
    const email = input.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast("Please enter a valid email address.");
      input.focus();
      return;
    }
    input.value = "";
    showToast("You're on the early-access list for our next seasonal pour.");
  });
}

function toggleBag(open) {
  dom.bagDrawer.classList.toggle("is-open", open);
  dom.bagDrawer.setAttribute("aria-hidden", String(!open));
  document.body.classList.toggle("drawer-open", open);

  if (open) {
    dom.drawerBackdrop.hidden = false;
    requestAnimationFrame(() => dom.drawerBackdrop.classList.add("is-open"));
  } else {
    dom.drawerBackdrop.classList.remove("is-open");
    setTimeout(() => {
      if (!dom.bagDrawer.classList.contains("is-open")) dom.drawerBackdrop.hidden = true;
    }, 320);
  }
}

function renderBag() {
  const totalQty = state.bag.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = state.bag.reduce((sum, item) => sum + item.qty * item.unitPrice, 0);
  dom.bagCount.textContent = String(totalQty);
  dom.bagSubtotal.textContent = formatMoney(subtotal);

  if (!state.bag.length) {
    dom.bagItems.innerHTML = `<p class="bag-empty">Your bag is empty. Pick a signature pour from the showcase.</p>`;
    return;
  }

  dom.bagItems.innerHTML = "";
  state.bag.forEach((item) => {
    const product = PRODUCTS.find((p) => p.id === item.id);
    if (!product) return;

    const row = document.createElement("div");
    row.className = "bag-row";
    row.style.setProperty("--thumb-primary", product.palette.primary);
    row.style.setProperty("--thumb-secondary", product.palette.secondary);

    row.innerHTML = `
      <div class="bag-row__thumb"></div>
      <div>
        <div class="bag-row__title">${item.name}</div>
        <div class="bag-row__meta">${item.size} oz &middot; ${formatMoney(item.unitPrice)}</div>
      </div>
      <div class="bag-row__qty">
        <button type="button" class="qty-btn" aria-label="Decrease quantity">&minus;</button>
        <span>${item.qty}</span>
        <button type="button" class="qty-btn" aria-label="Increase quantity">+</button>
      </div>
    `;

    const img = document.createElement("img");
    img.alt = item.name;
    attachImageWithFallback(img, product.heroImage, () => buildCupFallback(product));
    row.querySelector(".bag-row__thumb").appendChild(img);

    const [decBtn, incBtn] = row.querySelectorAll(".qty-btn");
    decBtn.addEventListener("click", () => {
      item.qty -= 1;
      if (item.qty <= 0) state.bag = state.bag.filter((i) => i.key !== item.key);
      saveBag();
      renderBag();
    });
    incBtn.addEventListener("click", () => {
      item.qty += 1;
      saveBag();
      renderBag();
    });

    dom.bagItems.appendChild(row);
  });
}

function initScrollHeader() {
  const onScroll = () => {
    dom.siteHeader.classList.toggle("is-scrolled", window.scrollY > 48);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

function preloadNextHeroImages() {
  PRODUCTS.forEach((product) => {
    const img = new Image();
    img.src = product.heroImage;
  });
}

/* ==========================================================================
   Boot
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  cacheDom();
  applyBranding();
  buildQuickMenuAndThumbs();
  buildMenuGrid();
  renderBag();

  // Mount Slide 01 immediately underneath the preloader
  renderSlide(0, "next", true);

  initNavigation();
  initSizeAndBag();
  initScrollHeader();
  startParallaxLoop();
  preloadNextHeroImages();
  initPreloader();
});
