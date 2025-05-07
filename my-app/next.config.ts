import type { NextConfig } from "next";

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
      }, 
      {
        hostname : 'api.qrserver.com'
      },
      // {
      //   hostname : 'https://gluckawsbucket.s3.ap-southeast-2.amazonaws.com'
      // }
    ], 
  },

  eslint:{
    ignoreDuringBuilds : true  // ✅ Ignores ESLint warnings during build
  },

  typescript: {
    ignoreBuildErrors: true,
  },

  experimental : {
    esmExternals : "loose"
  },
  
  webpack: (config) => {
     config.externals = [...config.externals, 'bcrypt'];
     return config;
      },
};

module.exports = nextConfig

