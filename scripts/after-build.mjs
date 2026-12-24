// Runs after `next build`, to finish the out/ folder.
import { existsSync, readFileSync, rmSync } from "node:fs";

// Source films used by scripts/, never shown on the site. They would add 27 MB to every upload.
rmSync("out/video", { recursive: true, force: true });

for (const file of [".htaccess", "index.html", "404.html", "api/enquiry.php", "api/lib/.htaccess", "admin/index.php", "uploads/.htaccess"]) {
  if (!existsSync(`out/${file}`)) throw new Error(`out/${file} is missing, so this build must not be uploaded.`);
}
if (/rel="canonical" href="https?:\/\/(localhost|www\.example\.)/.test(readFileSync("out/index.html", "utf8"))) {
  console.warn("\nDo not upload this build yet: it does not have your real web address yet.\nCopy .env.example to .env.local, put in your real web address, and run npm run build again.");
  process.exit(0);
}
console.log("\nThe out folder is ready. Upload everything inside it to public_html (see docs/HOSTING.md).");
