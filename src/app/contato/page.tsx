import type { Metadata } from "next";
import View from "@/components/View";
import html from "@/content/contato";

export const metadata: Metadata = {
  title: "Contato",
  description: "Conte o que o seu negócio precisa e fale direto com o Bruno pelo WhatsApp.",
  alternates: { canonical: "/contato/" },
};

export default function Page() {
  return <View name="contato" html={html} />;
}
