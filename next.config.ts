import type { NextConfig } from "next";
const nextConfig:NextConfig={transpilePackages:["next-mdx-remote"],images:{unoptimized:true,remotePatterns:[{protocol:"https",hostname:"raw.githubusercontent.com"},{protocol:"https",hostname:"ghchart.rshah.org"}]}};
export default nextConfig;