import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 90 para las portadas de proyectos: con 75 el texto de las capturas se ve borroso.
  images: { qualities: [75, 90] },
};

export default nextConfig;
