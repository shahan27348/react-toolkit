import type { NextConfig } from 'next';

const transpilePackages = [
  '@react-toolkit/activity-log',
  '@react-toolkit/command-palette',
  '@react-toolkit/confirm-dialog',
  '@react-toolkit/copy-button',
  '@react-toolkit/file-uploader',
  '@react-toolkit/image-compressor',
  '@react-toolkit/password-strength',
  '@react-toolkit/product-tour',
  '@react-toolkit/signature-pad',
  '@react-toolkit/toast',
];

const nextConfig: NextConfig = {
  transpilePackages,
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
