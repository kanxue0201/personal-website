/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack(config) {
    config.module.rules.push({ test: /\.md$/, type: 'asset/source' });
    return config;
  },
  // 站点无外部字体、无远程图片，构建后可完全离线运行
};

export default nextConfig;
