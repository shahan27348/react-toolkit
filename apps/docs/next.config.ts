import type { NextConfig } from 'next';

const transpilePackages = [
  '@react-toolkitshahan348/activity-log',
  '@react-toolkitshahan348/command-palette',
  '@react-toolkitshahan348/confirm-dialog',
  '@react-toolkitshahan348/copy-button',
  '@react-toolkitshahan348/file-uploader',
  '@react-toolkitshahan348/image-compressor',
  '@react-toolkitshahan348/password-strength',
  '@react-toolkitshahan348/product-tour',
  '@react-toolkitshahan348/signature-pad',
  '@react-toolkitshahan348/toast',
];

const nextConfig: NextConfig = {
  transpilePackages,
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
