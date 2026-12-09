import type { NextConfig } from 'next';

const isGitHubPages = process.env.GITHUB_PAGES === 'true';

const nextConfig: NextConfig = {
  transpilePackages: ['three'],
  ...(isGitHubPages
    ? {
        output: 'export',
        basePath: '/pololab-9n3',
        assetPrefix: '/pololab-9n3/',
        images: { unoptimized: true },
      }
    : {}),
};

export default nextConfig;
