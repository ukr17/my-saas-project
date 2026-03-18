/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: [
    "@proagency/config",
    "@proagency/server",
    "@proagency/billing",
    "@proagency/automation",
    "@proagency/chatbot",
    "@proagency/emails",
    "@proagency/analytics"
  ]
};

export default nextConfig;

