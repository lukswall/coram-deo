"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";
import { useFavoritos } from "@/components/FavoritesProvider";

const itensPrincipais = [
  {
    href: "/",
    label: "Início",
    icon: (
      <path d="M3 10.5 12 3l9 7.5M5.5 9.5V20a1 1 0 0 0 1 1H10v-6h4v6h3.5a1 1 0 0 0 1-1V9.5" />
    ),
  },
  {
    href: "/versiculos",
    label: "Versículos",
    icon: (
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15ZM4 20.5A2.5 2.5 0 0 1 6.5 18H20M8 7h8M8 11h5" />
    ),
  },
  {
    href: "/devocional",
    label: "Devocional",
    icon: (
      <path d="M12 20s-7-4.35-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 10c0 5.65-7 10-7 10Z" />
    ),
  },
  {
    href: "/teologos",
    label: "Teólogos",
    icon: (
      <path d="M7 8h10M7 12h6M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10Z" />
    ),
  },
  {
    href: "/livros",
    label: "Livros",
    icon: (
      <path d="M5 4h5v16H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm7 0h7a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-7V4ZM8 8h6M8 12h6" />
    ),
  },
];

const itensExtras = [
  { href: "/catecismo", label: "Catecismo", icone: "📜" },
  { href: "/oracoes", label: "Orações", icone: "🙏" },
  { href: "/hinos", label: "Hinos", icone: "🎵" },
  { href: "/plano-leitura", label: "Plano de leitura", icone: "🗓️" },
];

export default function TopNav() {
  const pathname = usePathname();
  const { favoritos } = useFavoritos();
  const menuRef = useRef<HTMLDetailsElement>(null);

  const extraAtivo = itensExtras.some((item) => pathname.startsWith(item.href));

  useEffect(() => {
    function fecharAoClicarFora(evento: PointerEvent) {
      const menu = menuRef.current;
      if (!menu?.open) return;
      if (evento.target instanceof Node && !menu.contains(evento.target)) {
        menu.open = false;
      }
    }

    function fecharComEsc(evento: KeyboardEvent) {
      if (evento.key === "Escape" && menuRef.current?.open) {
        menuRef.current.open = false;
      }
    }

    document.addEventListener("pointerdown", fecharAoClicarFora);
    document.addEventListener("keydown", fecharComEsc);
    return () => {
      document.removeEventListener("pointerdown", fecharAoClicarFora);
      document.removeEventListener("keydown", fecharComEsc);
    };
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-line/80 bg-surface/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-3 px-4 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Cristão Devocional — Início">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-indigo-800 text-sm font-bold text-white shadow-md shadow-indigo-600/20">
            ✝
          </span>
          <span className="hidden flex-col leading-tight lg:flex">
            <span className="text-sm font-bold tracking-tight text-ink">Cristão Devocional</span>
            <span className="text-[11px] text-subtle">Fé para o dia a dia</span>
          </span>
        </Link>

        <nav className="no-scrollbar flex min-w-0 flex-1 items-center gap-1 overflow-x-auto">
          {itensPrincipais.map((item) => {
            const ativo = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-label={item.label}
                className={`flex shrink-0 items-center gap-2 rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                  ativo
                    ? "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-200"
                    : "text-muted hover:bg-elevated hover:text-ink"
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 shrink-0"
                >
                  {item.icon}
                </svg>
                <span className="hidden md:inline">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1">
          <Link
            href="/guardados"
            aria-label={`Meus guardados (${favoritos.length})`}
            title="Meus guardados"
            className={`relative flex h-9 items-center gap-2 rounded-full px-3 text-sm font-medium transition-colors ${
              pathname.startsWith("/guardados")
                ? "bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-200"
                : "text-muted hover:bg-elevated hover:text-ink"
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              fill={favoritos.length > 0 ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-[18px] w-[18px]"
            >
              <path d="M12 20s-7-4.35-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 10c0 5.65-7 10-7 10Z" />
            </svg>
            <span className="hidden xl:inline">Guardados</span>
            {favoritos.length > 0 && (
              <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold leading-none text-white">
                {favoritos.length}
              </span>
            )}
          </Link>

          <details key={pathname} ref={menuRef} className="group relative">
            <summary
              className={`flex h-9 cursor-pointer select-none items-center gap-1.5 rounded-full px-3 text-sm font-medium transition-colors ${
                extraAtivo
                  ? "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-200"
                  : "text-muted hover:bg-elevated hover:text-ink"
              }`}
            >
              Mais
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5 transition-transform group-open:rotate-180"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>
            <div className="absolute right-0 top-full z-40 mt-2 w-56 rounded-2xl border border-line bg-card p-2 shadow-xl shadow-stone-900/10">
              {itensExtras.map((item) => {
                const ativo = pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                      ativo
                        ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-200"
                        : "text-muted hover:bg-elevated hover:text-ink"
                    }`}
                  >
                    <span className="text-base">{item.icone}</span>
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </details>

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
