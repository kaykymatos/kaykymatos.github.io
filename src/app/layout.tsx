import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { translations } from "@/data/translations";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const { pageTitle, metaDescription } = translations.pt;

export const metadata: Metadata = {
  metadataBase: new URL("https://kaykymatos.github.io"),
  title: pageTitle,
  description: metaDescription,
  keywords: [
    "C#",
    "ASP.NET Core",
    "Back-end",
    "Inteligência Artificial",
    "Analista de Sistemas",
    "CI&T",
    "Angular",
    "React",
    "Typescript",
    "Java",
    "Portfólio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Kayky Matos",
    locale: "pt_BR",
    title: pageTitle,
    description: metaDescription,
    // A real .png: GitHub Pages picks the content type from the extension.
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Kayky Matos — Back-end · C# · .NET · Agentes de IA",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/icon.svg", apple: "/apple-touch-icon.png" },
};

export const viewport: Viewport = {
  themeColor: "#0d0e0d",
};

// Runs before first paint so a saved light theme never flashes dark.
const themeScript = `try{if(localStorage.getItem("theme")==="light"){document.documentElement.classList.remove("dark");document.querySelector('meta[name="theme-color"]')?.setAttribute("content","#f2f0ea")}}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`dark ${geistSans.variable} ${geistMono.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="antialiased">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
      </body>
    </html>
  );
}
