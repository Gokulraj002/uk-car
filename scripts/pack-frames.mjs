// Packs a folder of film frames (001.webp, 002.webp...) into four files, so the browser makes four
// requests instead of over a hundred. The first holds every 8th frame, which is enough to scroll
// through the whole film; each later one fills in the gaps. useScrollFrames.js reads them.
// Run by build-media.sh: node scripts/pack-frames.mjs <from> <to>
//
// File layout, little-endian: number of frames, then index and size of each, then the pictures.
import { copyFileSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const [from, to] = process.argv.slice(2);
const names = readdirSync(from).filter((f) => f.endsWith(".webp")).sort();
rmSync(to, { recursive: true, force: true });
mkdirSync(to, { recursive: true });
copyFileSync(`${from}/${names[0]}`, `${to}/001.webp`); // the still shown before the film is ready

const taken = new Set();
const sizes = [8, 4, 2, 1].map((step, n) => {
  const picks = names.map((_, i) => i).filter((i) => !taken.has(i) && (i % step === 0 || i === names.length - 1));
  picks.forEach((i) => taken.add(i));
  const pictures = picks.map((i) => readFileSync(`${from}/${names[i]}`));
  const head = Buffer.alloc(4 + picks.length * 8);
  head.writeUInt32LE(picks.length, 0);
  picks.forEach((i, k) => {
    head.writeUInt32LE(i, 4 + k * 8);
    head.writeUInt32LE(pictures[k].length, 8 + k * 8);
  });
  const file = Buffer.concat([head, ...pictures]);
  writeFileSync(`${to}/${n + 1}.bin`, file);
  return `${Math.round(file.length / 1024)} KB`;
});
console.log(`${to}: ${names.length} frames in packs of ${sizes.join(", ")}`);
