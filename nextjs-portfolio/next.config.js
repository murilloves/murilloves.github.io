const basePath = process.env.NODE_ENV === "production" ? "/dev" : "";

/** @type {import('next').NextConfig} */
const withMDX = require("@next/mdx")({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: [],
    rehypePlugins: [],
  },
});

const nextConfig = {
  // Configure for GitHub Pages subdirectory
  basePath: basePath,
  assetPrefix: basePath,

  // Ensure static export works properly
  // distDir: "../dev",

  // Add this line for static export
  output: "export",

  // Remove trailing slash to prevent issues with GitHub Pages
  trailingSlash: true,

  experimental: {
    mdxRs: true,
  },

  images: {
    unoptimized: true, // Required for static export
    domains: ["your-domain.com"],
    formats: ["image/avif", "image/webp"],
  },

  async headers() {
    return [
      {
        source: "/landing.html",
        headers: [
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
        ],
      },
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
        ],
      },
    ];
  },
};

module.exports = withMDX(nextConfig);
