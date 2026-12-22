import type { NextConfig } from "next";

const config: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  devIndicators: false,
  async redirects() {
    return ["/checkout", "/receipt"].map(source => ({
      source, destination: "/cart", permanent: false,
    }));
  },
};

export default config;
