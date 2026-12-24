import { site } from "@/config/site";

export const dynamic = "force-static";

export default function manifest() {
  return {
    name: site.name,
    short_name: site.name,
    lang: "en-GB",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#0b0b0c",
    icons: [{ src: "/brand/icon-512.png", sizes: "512x512", type: "image/png" }],
  };
}
