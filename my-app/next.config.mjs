/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  turbopack: {
    resolveAlias: {
      // Prevent extension conflicts
      'crypto': false,
      'stream': false,
      'util': false,
    },
  },
};

export default nextConfig;
