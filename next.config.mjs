/** @type {import('next').NextConfig} */
const nextConfig = {
  // Build to plain static files in ./out (deployed to GitHub Pages by CI).
  output: "export",
  // Emit `page/index.html` rather than `page.html`, so every static file server
  // (not just GitHub Pages) can serve clean URLs like /blog and /tutorials.
  trailingSlash: true,
  // GitHub Pages has no image-optimization server, so serve images as-is.
  images: { unoptimized: true },
};

export default nextConfig;
