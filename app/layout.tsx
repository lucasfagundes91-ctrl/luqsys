import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { WhatsAppFloat } from "./_components/WhatsAppFloat";

// Google Analytics (propriedade "Luqsys"). Clique no WhatsApp conta como lead.
const GA_ID = "G-263EBY0N1F";
const GA_SCRIPT = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("config","${GA_ID}");document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href*="wa.me"]');if(a)gtag("event","generate_lead",{method:"whatsapp",page_path:location.pathname});},true);`;

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.luqsys.com.br"),
  // "./" = cada página aponta pra ela mesma com www (o site também abre sem www)
  alternates: { canonical: "./" },
  title: {
    default: "Luqsys — Sistemas de Gestão Empresarial",
    template: "%s · Luqsys",
  },
  description:
    "Sistema sob medida pra sua empresa, com preço fechado e entrega por etapas — ou um dos nossos sistemas de gestão prontos pra usar.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/luqsys-icon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/luqsys-icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/luqsys-icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Luqsys — Sistemas de Gestão Empresarial",
    description:
      "Soluções práticas de gestão para pequenas e médias empresas.",
    url: "https://www.luqsys.com.br",
    siteName: "Luqsys",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/luqsys-og.png",
        width: 1200,
        height: 630,
        alt: "Luqsys — Sistemas de Gestão Empresarial",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Luqsys — Sistemas de Gestão Empresarial",
    description:
      "Soluções práticas de gestão para pequenas e médias empresas.",
    images: ["/luqsys-og.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <head>
        <script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        />
        <script dangerouslySetInnerHTML={{ __html: GA_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-bg font-sans antialiased">
        {children}
        <WhatsAppFloat />
      </body>
    </html>
  );
}
