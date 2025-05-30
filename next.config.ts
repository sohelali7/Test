import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Add your external image domains here
      {
        protocol: 'https',
        hostname: 'carpetmarketbucket.s3.amazonaws.com',
        pathname: '/**', // Match any path for gravatar images
      },
     {
        protocol: "https",
        hostname: "example.com",
        pathname: "/images/**", // Match all images under /images
      },
    ],
    domains: ['carpetmarketbucket.s3.amazonaws.com','example.com'],
  },  
};

export default nextConfig;