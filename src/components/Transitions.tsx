"use client";
import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ROTAS } from "./site";

const EASE = "cubic-bezier(.7,0,.2,1)";

/**
 * Cortina entre páginas (mesma animação da versão anterior), link ativo no menu
 * e redirecionamento dos endereços antigos com # (ex.: /#contato → /contato/).
 */
export default function Transitions() {
  const router = useRouter();
  const pathname = usePathname();
  const curtain = useRef<HTMLDivElement>(null);
  const pending = useRef(false);

  // endereços antigos: /#solucoes → /solucoes/
  useEffect(() => {
    const h = location.hash.slice(1);
    if (h && ROTAS.includes(`/${h}/`)) router.replace(`/${h}/`);
  }, [router]);

  // intercepta links internos para tocar a cortina antes de trocar de página
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function onClick(e: MouseEvent) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.("a");
      if (!a || a.target === "_blank") return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || !ROTAS.includes(url.pathname)) return;
      e.preventDefault();
      document.getElementById("navmenu")?.closest(".nav")?.classList.remove("open");
      if (url.pathname === location.pathname) { scrollTo(0, 0); return; }
      const el = curtain.current;
      const i = el?.querySelector("i");
      const b = el?.querySelector("b");
      if (reduce || !el || !i || !b || !i.animate || pending.current) { router.push(url.pathname); return; }
      pending.current = true;
      el.style.visibility = "visible";
      b.animate([{ transform: "translateX(-50vw)" }, { transform: "translateX(110vw)" }], { duration: 760, easing: EASE });
      i.style.transformOrigin = "left";
      i.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: 380, easing: EASE, fill: "forwards" })
        .finished.then(() => router.push(url.pathname));
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [router]);

  // nova página: abre a cortina e marca o link ativo
  useEffect(() => {
    scrollTo(0, 0);
    document.querySelectorAll<HTMLAnchorElement>(".sub-links a, .links a").forEach((a) => {
      if (new URL(a.href).pathname === pathname) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    const el = curtain.current;
    const i = el?.querySelector("i");
    if (!pending.current || !el || !i) return;
    i.style.transformOrigin = "right";
    i.animate([{ transform: "scaleX(1)" }, { transform: "scaleX(0)" }], { duration: 420, easing: EASE, fill: "forwards" })
      .finished.finally(() => { el.style.visibility = "hidden"; pending.current = false; });
  }, [pathname]);

  return (
    <div className="curtain" id="curtain" aria-hidden="true" ref={curtain}>
      <i></i>
      <b></b>
    </div>
  );
}
