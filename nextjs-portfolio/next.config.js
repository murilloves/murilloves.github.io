/** @type {import('next').NextConfig} */
const withMDX = require("@next/mdx")({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: [],
    rehypePlugins: [],
  },
});

const nextConfig = {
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
    ];
  },

  // Add this line for static export
  output: "export",

  experimental: {
    mdxRs: true,
  },
  images: {
    // Note: next/image optimization will NOT work with static export.
    // You might need to use standard <img> tags or a different image optimization service.
    // If you keep next/image, it will fallback to a basic <img> tag without optimization.
    unoptimized: true, // Consider adding this if you want to use next/image without optimization errors
    domains: ["your-domain.com"],
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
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
