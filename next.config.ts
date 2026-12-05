import type { NextConfig } from "next";
import { basePath, siteUrl } from "./src/config/doctor";

const config: NextConfig = {
  output: "export",
  experimental: { globalNotFound: true },
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  env: { SITE_URL: siteUrl },
};
export default config;
