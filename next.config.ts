import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  // A antiga página de rascunho virou a seção "Projetos" da Home.
  async redirects() {
    return [
      { source: "/dududu-edu", destination: "/#projetos", permanent: false },
    ];
  },
};

export default nextConfig;
