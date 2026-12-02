import type { Metadata } from "next";
import HomeFx from "@/components/HomeFx";
import html from "@/content/inicio";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <div className="stage view in" id="top" data-view="inicio" dangerouslySetInnerHTML={{ __html: html }} />
      <HomeFx />
    </>
  );
}
