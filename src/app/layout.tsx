import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import TopNav from "@/components/TopNav";
import { FavoritesProvider } from "@/components/FavoritesProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Cristão Devocional",
  description:
    "Versículos, devocionais, catecismo, orações, hinos, plano de leitura, livros e ensinamentos de teólogos reformados, arminianos e clássicos.",
};

const temaInicial = `(function(){try{var t=localStorage.getItem("cristao:tema");var d=t==="escuro"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches);if(d){document.documentElement.classList.add("dark");}}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-dvh antialiased">
        <script dangerouslySetInnerHTML={{ __html: temaInicial }} />
        <FavoritesProvider>
          <div className="flex min-h-dvh flex-col">
            <TopNav />
            <div className="flex flex-1 flex-col">{children}</div>
          </div>
        </FavoritesProvider>
      </body>
    </html>
  );
}
