"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import {
  Languages,
  Map as MapIcon,
  Menu,
  Moon,
  Newspaper,
  PlugZap,
  Settings,
  Sun,
  Wrench,
  X,
} from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", key: "navMap" as const, icon: MapIcon },
  { href: "/directory", key: "navDirectory" as const, icon: PlugZap },
  { href: "/blog", key: "navBlog" as const, icon: Newspaper },
  { href: "/tools", key: "navTools" as const, icon: Wrench },
] as const;

export function SiteHeader() {
  const { t, lang, setLang } = useLanguage();
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-sand-deep bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/85">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="Doha Pulse — home">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-maroon text-paper">
            <PlugZap className="h-5 w-5" strokeWidth={1.75} />
          </span>
          <span className="leading-none">
            <span className="font-display block text-xl font-semibold tracking-tight text-ink">
              Doha Pulse
            </span>
            <span className="mt-0.5 block text-[11px] font-medium tracking-wide text-ink-soft">
              دوحة بلس · EV charging in Doha
            </span>
          </span>
        </Link>

        <nav className="ms-4 hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV.map(({ href, key, icon: Icon }) => {
            const active = pathname === href || (href !== "/" && pathname.startsWith(href));
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-maroon-soft text-maroon"
                    : "text-ink-soft hover:bg-sand hover:text-ink",
                )}
              >
                <Icon className="h-4 w-4" strokeWidth={1.75} />
                {t(key)}
              </Link>
            );
          })}
        </nav>

        <div className="ms-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setLang(lang === "en" ? "ar" : "en")}
            className="flex items-center gap-1.5 rounded-md border border-sand-deep bg-paper px-2.5 py-2 text-sm font-medium text-ink hover:bg-sand"
            aria-label={lang === "en" ? "Switch to Arabic" : "Switch to English"}
          >
            <Languages className="h-4 w-4" strokeWidth={1.75} />
            <span>{lang === "en" ? "عربي" : "EN"}</span>
          </button>
          <button
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="flex h-9 w-9 items-center justify-center rounded-md border border-sand-deep bg-paper text-ink hover:bg-sand"
            aria-label="Toggle dark mode"
          >
            <Sun className="h-4 w-4 dark:hidden" strokeWidth={1.75} />
            <Moon className="hidden h-4 w-4 dark:block" strokeWidth={1.75} />
          </button>
          <Link
            href="/admin"
            className="hidden h-9 items-center gap-1.5 rounded-md border border-sand-deep bg-paper px-2.5 text-sm font-medium text-ink hover:bg-sand sm:flex"
          >
            <Settings className="h-4 w-4" strokeWidth={1.75} />
            {t("navAdmin")}
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-md border border-sand-deep bg-paper text-ink hover:bg-sand md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-sand-deep bg-paper px-4 py-2 md:hidden" aria-label="Mobile">
          {NAV.map(({ href, key, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 rounded-md px-3 py-2.5 text-sm font-medium text-ink hover:bg-sand"
            >
              <Icon className="h-4 w-4" strokeWidth={1.75} />
              {t(key)}
            </Link>
          ))}
          <Link
            href="/admin"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 rounded-md px-3 py-2.5 text-sm font-medium text-ink hover:bg-sand"
          >
            <Settings className="h-4 w-4" strokeWidth={1.75} />
            {t("navAdmin")}
          </Link>
        </nav>
      )}
    </header>
  );
}
