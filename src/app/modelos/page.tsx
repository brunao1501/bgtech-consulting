import type { Metadata } from "next";
import View from "@/components/View";
import html from "@/content/modelos";

export const metadata: Metadata = {
  title: "Experimente",
  description: "Navegue por seis modelos de sites, teste um sistema de agendamento e converse com o assistente de IA da BGTech.",
  alternates: { canonical: "/modelos/" },
};

export default function Page() {
  return <View name="modelos" html={html} />;
}
