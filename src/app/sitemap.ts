import type { MetadataRoute } from "next";

const SITE = "https://bgtechconsulting.com.br";
const PAGINAS = ["/", "/solucoes/", "/modelos/", "/clientes/", "/sobre/", "/contato/"];
const MODELOS = ["dentista", "advocacia", "contabilidade", "estetica", "restaurante", "educacao"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGINAS.map((p) => ({ url: SITE + p, priority: p === "/" ? 1 : 0.8 })),
    ...MODELOS.map((m) => ({ url: `${SITE}/modelos/${m}/`, priority: 0.5 })),
  ];
}
