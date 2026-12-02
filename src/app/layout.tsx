import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import SubHead from "@/components/SubHead";
import Footer from "@/components/Footer";
import Transitions from "@/components/Transitions";
import "./globals.css";

const SITE = "https://bgtechconsulting.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "BGTech Consulting | Sites, Sistemas e Automação",
    template: "%s | BGTech Consulting",
  },
  description:
    "Sites profissionais, sistemas personalizados e atendimento com IA para o seu negócio. Conheça as soluções da BGTech Consulting e converse sobre seu projeto.",
  icons: {
    icon: [
      { url: "/assets/favicon-32x32.png?v=3", sizes: "32x32", type: "image/png" },
      { url: "/assets/favicon-16x16.png?v=3", sizes: "16x16", type: "image/png" },
      { url: "/assets/favicon-512x512.png?v=3", sizes: "512x512", type: "image/png" },
    ],
    apple: "/assets/apple-touch-icon.png?v=3",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "BGTech Consulting",
    title: "BGTech Consulting — Sua próxima fase começa aqui.",
    description: "Sites, sistemas e atendimento com IA para o seu negócio. Explore nossos modelos e converse com a BGTech.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#020204",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// animação de entrada só no primeiro carregamento da página inicial
const INTRO = `if(location.pathname==='/'){document.documentElement.classList.add('intro');setTimeout(function(){document.documentElement.classList.remove('intro')},4000)}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,600;1,600&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: INTRO }} />
      </head>
      <body>
        <SubHead />
        <Transitions />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
