import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const heroPath = resolve(__dirname, '../src/assets/photos/hero-mining-truck.jpg');
const outPath = resolve(__dirname, '../public/og-image.jpg');

const W = 1200;
const H = 630;

const svg = `
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Dark gradient overlay -->
    <linearGradient id="dark" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#07090f" stop-opacity="0.88"/>
      <stop offset="0.55" stop-color="#07090f" stop-opacity="0.74"/>
      <stop offset="1" stop-color="#0b0e15" stop-opacity="0.92"/>
    </linearGradient>
    <!-- Chrome gradient for MUDISI -->
    <linearGradient id="chrome" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset="0.48" stop-color="#c7ccd4"/>
      <stop offset="0.6" stop-color="#8a9099"/>
      <stop offset="1" stop-color="#ffffff"/>
    </linearGradient>
    <!-- Amber glow for tagline -->
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="4"/>
      <feMerge>
        <feMergeNode/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
    <!-- Fine vertical lines (subtle industrial texture) -->
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M0 0 L 0 48" stroke="rgba(139,148,164,0.05)" stroke-width="1"/>
    </pattern>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#dark)"/>
  <rect width="${W}" height="${H}" fill="url(#grid)"/>

  <!-- Amber radial glow top-right -->
  <circle cx="1020" cy="140" r="260" fill="rgba(245,147,0,0.18)"/>

  <!-- Hazard stripe top -->
  <g>
    <rect x="0" y="0" width="${W}" height="6" fill="#f59300"/>
    <path d="M 0 0 L 0 6 L 24 6 L 42 0 Z M 48 0 L 24 0 L 42 6 L 72 6 L 90 0 Z M 96 0 L 72 0 L 90 6 L 120 6 L 138 0 Z"
          fill="#07090f" opacity="0.55"/>
  </g>

  <!-- Eyebrow -->
  <text x="80" y="152"
        font-family="Barlow Condensed, Arial Black, Helvetica, sans-serif"
        font-weight="800"
        font-size="22"
        letter-spacing="7"
        fill="#f59300">
    MUDISI PARTS &amp; SPARES · HARARE · SINCE 1997
  </text>

  <!-- MUDISI chrome -->
  <text x="80" y="340"
        font-family="Barlow Condensed, Arial Black, Helvetica, sans-serif"
        font-weight="800"
        font-size="200"
        letter-spacing="-2"
        fill="url(#chrome)">
    MUDISI
  </text>

  <!-- Tagline -->
  <text x="80" y="420"
        font-family="Barlow Condensed, Arial Black, Helvetica, sans-serif"
        font-weight="800"
        font-size="56"
        letter-spacing="2"
        fill="#ffffff">
    HEAVY-DUTY PARTS.
  </text>
  <text x="80" y="488"
        font-family="Barlow Condensed, Arial Black, Helvetica, sans-serif"
        font-weight="800"
        font-size="56"
        letter-spacing="2"
        fill="#f59300"
        filter="url(#glow)">
    DELIVERED.
  </text>

  <!-- Bottom meta row -->
  <line x1="80" y1="546" x2="520" y2="546" stroke="rgba(245,147,0,0.5)" stroke-width="1"/>
  <text x="80" y="580"
        font-family="Inter, Helvetica, Arial, sans-serif"
        font-weight="700"
        font-size="18"
        letter-spacing="5"
        fill="#c7ccd4">
    19 BRANDS   ·   2–5 DAY DELIVERY   ·   SOURCED FROM SA
  </text>

  <!-- Hazard stripe bottom -->
  <g>
    <rect x="0" y="${H - 6}" width="${W}" height="6" fill="#f59300"/>
    <path d="M 0 ${H - 6} L 0 ${H} L 24 ${H} L 42 ${H - 6} Z M 48 ${H - 6} L 24 ${H - 6} L 42 ${H} L 72 ${H} L 90 ${H - 6} Z"
          fill="#07090f" opacity="0.55"/>
  </g>
</svg>
`;

async function main() {
  // Load hero, cover-crop to 1200×630, darken, then composite SVG with dark overlay + text.
  const base = await sharp(heroPath)
    .resize(W, H, { fit: 'cover', position: 'attention' })
    .modulate({ brightness: 0.55, saturation: 0.85 })
    .toBuffer();

  await sharp(base)
    .composite([{ input: Buffer.from(svg), top: 0, left: 0 }])
    .jpeg({ quality: 82, mozjpeg: true, progressive: true })
    .toFile(outPath);

  const { size } = await (await import('node:fs/promises')).stat(outPath);
  console.log(`og-image.jpg written: ${(size / 1024).toFixed(1)} kB`);
  if (size > 200 * 1024) console.warn('  ⚠ larger than 200 kB target');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
