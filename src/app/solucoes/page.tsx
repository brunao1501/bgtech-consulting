import type { Metadata } from "next";
import View from "@/components/View";
import html from "@/content/solucoes";

export const metadata: Metadata = {
  title: "Soluções",
  description: "Sites, sistemas sob medida e agentes de IA no WhatsApp. Três formas de crescer, sozinhas ou em conjunto.",
  alternates: { canonical: "/solucoes/" },
};

export default function Page() {
  return <View name="solucoes" html={html} />;
}
