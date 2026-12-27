// Runs after `next build`: checks out/, then fills hostinger/ with the files to upload.
import { execFileSync } from "node:child_process";
import { randomBytes } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import sharp from "sharp";

// Source films used by scripts/, never shown on the site. They would add 27 MB to every upload.
rmSync("out/video", { recursive: true, force: true });

// Smaller copies of every photo, for phones and small slots. src/lib/image-loader.js chooses between them.
let saved = 0;
await Promise.all(["photo", "dark"].flatMap((folder) =>
  readdirSync(`out/images/${folder}`).filter((f) => f.endsWith(".webp")).map(async (f) => {
    const path = `out/images/${folder}/${f}`;
    const original = readFileSync(path);
    for (const width of [480, 828]) {
      await sharp(original).resize({ width, withoutEnlargement: true }).webp({ quality: 74, effort: 5 }).toFile(path.replace(/\.webp$/, `-${width}.webp`));
    }
    const full = await sharp(original).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 76, effort: 5 }).toBuffer();
    if (full.length < original.length * 0.9) {
      writeFileSync(path, full);
      saved += original.length - full.length;
    }
  }),
));
console.log(`Photos sized for phones and tablets, and ${Math.round(saved / 1024)} KB saved on the full ones.`);

// The original wording, which the admin panel edits. Browsers are blocked from api/lib.
renameSync("out/editable.json", "out/api/lib/editable.json");

for (const file of [".htaccess", "index.html", "404.html", "api/enquiry.php", "api/lib/.htaccess", "api/lib/editable.json", "admin/index.php", "uploads/.htaccess"]) {
  if (!existsSync(`out/${file}`)) throw new Error(`out/${file} is missing, so this build must not be uploaded.`);
}

// These file names change whenever their content does, so browsers may keep them. For scroll frames,
// change the folder name. Done per folder because LiteSpeed (Hostinger) may not follow Apache's <If>.
for (const folder of ["out/_next/static", "out/frames"]) {
  writeFileSync(`${folder}/.htaccess`, `<IfModule mod_headers.c>
  <FilesMatch ".">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
</IfModule>
`);
}

const canonical = readFileSync("out/index.html", "utf8").match(/rel="canonical" href="([^"]+)"/)?.[1];
if (canonical && /localhost|\.example\./.test(canonical)) {
  throw new Error(`.env.local has ${canonical} as the web address. Put in the real one, then build again.`);
}
// An empty sitemap is an error to Google, so leave it out until the address is known.
if (!canonical) rmSync("out/sitemap.xml", { force: true });

mkdirSync("hostinger", { recursive: true });
const zip = resolve("hostinger/1-website.zip");
rmSync(zip, { force: true });
// Zipped from inside out/, so it unpacks straight into public_html, hidden .htaccess files included.
execFileSync("zip", ["-rqX", zip, ".", "-x", "*.DS_Store"], { cwd: "out" });

execFileSync(process.execPath, ["scripts/make-database.mjs"]);
copyFileSync("database/detail_circuit.sql", "hostinger/2-database.sql");

// Made once with its own random setup key, then left alone: it may hold the real password by now.
const config = "hostinger/detail-circuit-config.php";
if (!existsSync(config)) {
  const sample = readFileSync("database/detail-circuit-config.sample.php", "utf8");
  writeFileSync(config, sample.replace("'setup_key' => ''", `'setup_key' => '${randomBytes(16).toString("hex")}'`));
}
copyFileSync("docs/HOSTING.md", "hostinger/READ-ME-FIRST.md");

console.log(`\nReady to upload, in the hostinger folder:
  1-website.zip  (${(statSync(zip).size / 1e6).toFixed(1)} MB)  goes in public_html, then Extract
  2-database.sql  import once in phpMyAdmin
  detail-circuit-config.php  fill in, goes one level above public_html
  READ-ME-FIRST.md  the steps`);
if (!canonical) {
  console.warn("\nThis zip works, but Google links, the sitemap and the share picture need your web address.\nCopy .env.example to .env.local, put in the address, run npm run build again, and upload the new zip.");
}
