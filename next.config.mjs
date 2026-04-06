import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = fileURLToPath(new URL('.', import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  outputFileTracingRoot: projectRoot,
  webpack: (config, { webpack }) => {
    config.plugins.push(
      new webpack.NormalModuleReplacementPlugin(/^figma:asset\/(.*)$/, resource => {
        const match = resource.request.match(/^figma:asset\/(.*)$/);
        if (match) {
          resource.request = path.resolve(projectRoot, 'assets', match[1]);
        }
      }),
    );
    return config;
  },
};

export default nextConfig;
