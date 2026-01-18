/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',  // enable static HTML export
  images: { unoptimized: true },
  eslint: { ignoreDuringBuilds: true }  // optional for now
}

module.exports = nextConfig;