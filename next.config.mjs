/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // three.js ships untranspiled ESM examples; Next handles it, but we keep the
  // heavy 3D deps out of the server bundle where possible.
  transpilePackages: ['three'],
  eslint: { ignoreDuringBuilds: true },

  // Static export served from https://farhanlabibahan.github.io/portfolio
  // (lowercase repo path). Plain <img src> ignores basePath, so components
  // prefix with NEXT_PUBLIC_BASE_PATH.
  output: 'export',
  basePath: '/portfolio',
  assetPrefix: '/portfolio/',
  trailingSlash: true,
  env: { NEXT_PUBLIC_BASE_PATH: '/portfolio' },
};

export default nextConfig;
