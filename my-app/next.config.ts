import type { NextConfig } from "next";
import next from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        hostname:'lh3.googleusercontent.com'
      },
      {
        hostname: `${process.env.NEXT_PUBLIC_AWS_S3_BUCKET_NAME}.s3.${process.env.NEXT_PUBLIC_AWS_S3_REGION}.amazonaws.com`,
      },
      {
        hostname : 'img.icons8.com'
      } 
    ], // Add Google's image domain
  },
};

module.exports = nextConfig

