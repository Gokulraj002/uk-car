/**
 * Picks the photo size for the screen. scripts/after-build.mjs makes the 480 and 828 pixel copies,
 * so `next dev` and photos uploaded in the admin panel always use the full one.
 */
export default function imageLoader({ src, width }) {
  const sized = process.env.NODE_ENV === "production" && src.startsWith("/images/") && width < 1000;
  return sized ? src.replace(/\.webp$/, `-${width}.webp`) : src;
}
