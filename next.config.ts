/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  // Tidak perlu konfigurasi Tailwind karena pakai CDN
};

module.exports = nextConfig;
