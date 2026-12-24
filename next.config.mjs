/** @type {import('next').NextConfig} */
const nextConfig = {
  // Export a fully static site to `out/` on `next build` (no Node server needed).
  output: 'export',
  // The default Next.js image optimizer requires a server, so turn it off.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
