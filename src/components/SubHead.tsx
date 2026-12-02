import Link from "next/link";
import { PAGINAS } from "./site";

export default function SubHead() {
  return (
    <header className="sub-head" id="subHead">
      <nav className="sub-nav" aria-label="Páginas">
        <Link className="lg" href="/" aria-label="BGTech Consulting, início">
          <img src="/assets/bgtech-consulting.png" alt="BGTech Consulting" />
        </Link>
        <div className="sub-links">
          {PAGINAS.map((p) => (
            <Link key={p.href} href={p.href}>{p.label}</Link>
          ))}
        </div>
        <Link className="btn" href="/contato/"><span>Começar projeto</span></Link>
      </nav>
    </header>
  );
}
