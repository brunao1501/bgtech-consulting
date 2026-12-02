import PageFx from "./PageFx";

/** Uma página do site: o conteúdo HTML da versão anterior, com as animações de entrada e interações. */
export default function View({ name, html }: { name: string; html: string }) {
  return (
    <>
      <main className="view" data-view={name} dangerouslySetInnerHTML={{ __html: html }} />
      <PageFx />
    </>
  );
}
