import type { NextConfig } from "next";
import next from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    domains: ['lh3.googleusercontent.com'], // Add Google's image domain
  },
};

module.exports = nextConfig

