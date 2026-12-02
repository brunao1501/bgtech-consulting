import Link from "next/link";
import WhatsAppIcon from "./WhatsAppIcon";
import { INSTAGRAM, WHATSAPP } from "./site";

export default function Footer() {
  return (
    <footer id="foot">
      <div className="wrap">
        <img src="/assets/bgtech-consulting.png" alt="BGTech Consulting" />
        <span>© BGTech Consulting</span>
        <div className="social">
          <a className="soc ig" href={INSTAGRAM} target="_blank" rel="noopener" aria-label="Instagram da BGTech">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4.2" />
              <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a className="soc wa2" href={WHATSAPP} target="_blank" rel="noopener" aria-label="WhatsApp da BGTech">
            <WhatsAppIcon />
          </a>
        </div>
        <Link className="link" href="/">Início ↑</Link>
      </div>
    </footer>
  );
}
