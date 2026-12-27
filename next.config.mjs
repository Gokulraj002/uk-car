// The build writes a complete site to out/: HTML, the PHP form handler and the admin panel.
// Headers, HTTPS and the 404 page are set in public/.htaccess, because no Node server runs on the host.
const config = {
  output: "export",
  trailingSlash: true,
  images: { loader: "custom", loaderFile: "./src/lib/image-loader.js", deviceSizes: [480, 828, 1600], imageSizes: [] },
  turbopack: { root: import.meta.dirname },
};

export default config;
