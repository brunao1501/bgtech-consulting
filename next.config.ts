import type { NextConfig } from "next";

const SEGMENTOS = "dentista|advocacia|contabilidade|estetica|restaurante|educacao";

const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/portfolio",
        destination: "https://drive.google.com/file/d/13HX2EGRY8lcPRXUgZrhptH91xbmZ62B3/view",
        permanent: false,
      },
      // endereços antigos dos modelos (/dentista/ → /modelos/dentista/)
      { source: `/:slug(${SEGMENTOS})`, destination: "/modelos/:slug/", permanent: true },
      { source: `/:slug(${SEGMENTOS})/:path*`, destination: "/modelos/:slug/:path*", permanent: true },
    ];
  },
  async rewrites() {
    return {
      // os seis modelos continuam como sites estáticos em public/modelos/
      beforeFiles: [
        { source: `/modelos/:slug(${SEGMENTOS})`, destination: "/modelos/:slug/index.html" },
      ],
    };
  },
};

export default nextConfig;
