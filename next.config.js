/** @type {import('next').NextConfig} */

const path = require("path");

const sassOptions = {
  includePaths: [path.join(__dirname, "styles")],
};

const nextConfig = {
  sassOptions,
  reactStrictMode: true,
  images: {
    domains: ["res.cloudinary.com"],
  },
  // The CV lives on the current site. Links here still use /cv.pdf.
  async redirects() {
    return [
      {
        source: "/cv.pdf",
        destination: "https://wneve.dev/cv.pdf",
        permanent: true,
      },
    ];
  },
  // Archived site (v2.wneve.dev): keep every path out of search.
  // Don't also block crawlers in robots.txt, or they'll never see this header.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
};

module.exports = nextConfig;
