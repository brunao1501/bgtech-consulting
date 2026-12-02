import type { Metadata } from "next";
import View from "@/components/View";
import html from "@/content/clientes";

export const metadata: Metadata = {
  title: "Clientes",
  description: "Projetos reais feitos pela BGTech Consulting, com atendimento próximo do começo ao fim.",
  alternates: { canonical: "/clientes/" },
};

export default function Page() {
  return <View name="clientes" html={html} />;
}
