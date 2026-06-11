/** @type {import('next').NextConfig} 
const nextConfig = {
  // Expose streaming server URL to client
  env: {
    NEXT_PUBLIC_WS_URL: process.env.WS_BASE_URL ?? "wss://localhost:8001",
  },
  // Allow images from Google (user avatars)
  images: {
    domains: ["lh3.googleusercontent.com"],
  },
};

module.exports = nextConfig; 


const nextConfig = {
  proxy: {
    matcher: ["/dashboard/:path*", "/auth/login"],
  },
};

module.exports = nextConfig; */

/* @type {import('next').NextConfig} */
const nextConfig = {}

module.exports = nextConfig