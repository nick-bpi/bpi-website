// Makes the approved light logo (brand guide v2.0, page 1) from the original artwork.
// Shapes are untouched: only black becomes transparent, lettering charcoal, wave sage.
import sharp from 'sharp';
const src = process.argv[2] || 'scripts/logo-master.jpeg';
const { data, info } = await sharp(src).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: w, height: h } = info;
const out = Buffer.alloc(w * h * 4);
let box = [w, h, 0, 0];
for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
  const i = (y * w + x) * 3, o = (y * w + x) * 4;
  const wave = y / h > 0.522 && y / h < 0.66;
  const lum = Math.max(data[i], data[i + 1], data[i + 2]);
  const a = Math.max(0, Math.min(1, (lum - 22) / ((wave ? 196 : 240) - 22)));
  const c = wave ? [0x78, 0x9b, 0x94] : [0x26, 0x33, 0x2f];
  out.set([...c, Math.round(a * 255)], o);
  if (a > 0.3) box = [Math.min(box[0], x), Math.min(box[1], y), Math.max(box[2], x), Math.max(box[3], y)];
}
const [l, t, r, b] = box;
const art = sharp(out, { raw: { width: w, height: h, channels: 4 } }).extract({ left: l - 2, top: t - 2, width: r - l + 5, height: b - t + 5 });
const png = await art.png().toBuffer();
await sharp(png).png({ compressionLevel: 9 }).toFile('public/logo-light.png');
await sharp(png).resize(440).webp({ quality: 85, alphaQuality: 90 }).toFile('public/logo-light.webp');
console.log(await sharp('public/logo-light.webp').metadata().then(m => [m.width, m.height, m.size]), box);
await sharp({create:{width:1200,height:630,channels:3,background:'#fff'}}).composite([{input:await sharp(png).resize(800).toBuffer()}]).png().toFile('public/og.png');
