import type { NextConfig } from "next";

const isProductionDeployment = process.env.VERCEL_ENV === "production";

const nextConfig: NextConfig = {
  experimental: {
    agentUpgrade: "security",
  },
  assetPrefix: isProductionDeployment
    ? "https://cefin-landings-z9uk.vercel.app"
    : "",
  async redirects() {
    return [
      {
        source: "/landings/contadora-estrategica",
        destination: "/landings/despierta-tu-potencial-contable",
        permanent: true,
      },
      {
        source: "/landings/contadora-estrategica/inscripcion",
        destination: "/landings/despierta-tu-potencial-contable/inscripcion",
        permanent: true,
      },
      {
        source: "/landings/contadora-estrategica/gracias",
        destination: "/landings/despierta-tu-potencial-contable/gracias",
        permanent: true,
      },
      {
        source: "/landings/ia-contadores",
        destination: "/landings/master-ia",
        permanent: true,
      },
      {
        source: "/landings/ia-contadores/:path*",
        destination: "/landings/master-ia/:path*",
        permanent: true,
      },
    ];
  },
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cefin-landings-z9uk.vercel.app",
        pathname: "/**",
      },
    ],
  },
  trailingSlash: false,
};

export default nextConfig;
