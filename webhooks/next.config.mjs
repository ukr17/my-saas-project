/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["@proagency/config", "@proagency/server", "@proagency/billing"]
};

export default nextConfig;

