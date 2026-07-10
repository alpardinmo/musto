/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // All imagery is served locally from /public/media, so no remote patterns
    // are required. AVIF/WebP are emitted automatically for smaller payloads.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
