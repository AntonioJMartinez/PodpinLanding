// Builds the 1200×630 share image (Open Graph, X/Twitter, Article and WebPage primaryImage) from the app icon and screenshots.
// The PNG is committed so production builds never depend on local fonts. Rerun when the screenshots or positioning change.
import sharp from 'sharp';
import path from 'node:path';
import fs from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const W = 1200, H = 630, phoneH = 540, radius = 34;
const output = path.join(root, 'assets/og/podpin-og.png');

async function phone(name) {
  const resized = await sharp(path.join(root, 'assets', `${name}.png`)).resize({ height: phoneH }).png().toBuffer();
  const { width } = await sharp(resized).metadata();
  const mask = Buffer.from(`<svg width="${width}" height="${phoneH}"><rect width="${width}" height="${phoneH}" rx="${radius}" ry="${radius}"/></svg>`);
  return { input: await sharp(resized).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer(), width };
}

const font = "'Helvetica Neue', Helvetica, Arial, sans-serif";
const text = Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#151515"/><stop offset="1" stop-color="#050505"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <text x="80" y="300" font-family="${font}" font-size="76" font-weight="700" fill="#ffffff">Podpin</text>
  <text x="80" y="362" font-family="${font}" font-size="34" fill="#e6e6e6">The AI podcast player for</text>
  <text x="80" y="404" font-family="${font}" font-size="34" fill="#e6e6e6">ideas worth keeping.</text>
  <text x="80" y="470" font-family="${font}" font-size="24" fill="#9a9a9a">On-device transcripts · Pins with notes · Ask Podpin</text>
  <text x="80" y="508" font-family="${font}" font-size="24" fill="#9a9a9a">iPhone · iPad · Mac · Apple Watch</text>
</svg>`);

const icon = await sharp(path.join(root, 'assets/app-icon.png')).resize(112, 112).png().toBuffer();
const back = await phone('episode-detail');
const front = await phone('player');
await fs.mkdir(path.dirname(output), { recursive: true });
await sharp(text)
  .composite([
    { input: icon, left: 80, top: 130 },
    { input: back.input, left: W - 80 - front.width - back.width + 70, top: 60 },
    { input: front.input, left: W - 80 - front.width, top: 30 },
  ])
  .png({ compressionLevel: 9, palette: true, quality: 90 })
  .toFile(output);
const meta = await sharp(output).metadata();
console.log(`Wrote ${path.relative(root, output)} (${meta.width}×${meta.height}).`);
