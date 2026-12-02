import type { Metadata } from "next";
import View from "@/components/View";
import html from "@/content/sobre";

export const metadata: Metadata = {
  title: "Sobre",
  description: "Conheça o Bruno, fundador da BGTech Consulting, e como cada projeto começa pela escuta.",
  alternates: { canonical: "/sobre/" },
};

export default function Page() {
  return <View name="sobre" html={html} />;
}
