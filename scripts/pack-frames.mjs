// Turns a folder of film frames (001.png, 002.png...) into four files per format, so the browser
// makes four requests instead of over a hundred. The first holds every 8th frame, which is enough to
// scroll through the whole film; each later one fills in the gaps. useScrollFrames.js reads them.
// AVIF is about 45% smaller. WebP is for browsers that cannot show AVIF.
// Run by build-media.sh: node scripts/pack-frames.mjs <from> <to>
//
// File layout, little-endian: number of frames, then index and size of each, then the pictures.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import sharp from "sharp";

const [from, to] = process.argv.slice(2);
const names = readdirSync(from).filter((f) => f.endsWith(".png")).sort();
rmSync(to, { recursive: true, force: true });
mkdirSync(to, { recursive: true });

const FORMATS = { avif: { quality: 38, effort: 4 }, webp: { quality: 60, effort: 5 } };

async function encodeAll(format) {
  const pictures = [];
  let next = 0;
  await Promise.all(Array.from({ length: 4 }, async () => {
    for (let i = next++; i < names.length; i = next++) pictures[i] = await sharp(`${from}/${names[i]}`)[format](FORMATS[format]).toBuffer();
  }));
  return pictures;
}

for (const format of Object.keys(FORMATS)) {
  const pictures = await encodeAll(format);
  if (format === "webp") writeFileSync(`${to}/001.webp`, pictures[0]); // the still shown before the film is ready
  const taken = new Set();
  const sizes = [8, 4, 2, 1].map((step, n) => {
    const picks = names.map((_, i) => i).filter((i) => !taken.has(i) && (i % step === 0 || i === names.length - 1));
    picks.forEach((i) => taken.add(i));
    const head = Buffer.alloc(4 + picks.length * 8);
    head.writeUInt32LE(picks.length, 0);
    picks.forEach((i, k) => {
      head.writeUInt32LE(i, 4 + k * 8);
      head.writeUInt32LE(pictures[i].length, 8 + k * 8);
    });
    const file = Buffer.concat([head, ...picks.map((i) => pictures[i])]);
    writeFileSync(`${to}/${format}-${n + 1}.bin`, file);
    return `${Math.round(file.length / 1024)} KB`;
  });
  console.log(`${to}: ${names.length} ${format} frames in packs of ${sizes.join(", ")}`);
}
