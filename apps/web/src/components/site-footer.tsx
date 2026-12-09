"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { BrandLogo } from "@/components/brand-logo";
import { isFooterVisible } from "@/lib/footer-visibility";

// Grouped by what the visitor came for, so the footer reads as a small
// sitemap instead of one long row that wraps.
const FOOTER_GROUPS = [
  {
    title: "Plataforma",
    links: [
      { href: "/para-restaurantes", label: "Para restaurantes" },
      { href: "/para-produtores", label: "Para produtores" },
      { href: "/catalogo", label: "Catálogo" },
    ],
  },
  {
    title: "Ferramentas grátis",
    links: [
      {
        href: "/ferramentas/calculadora-margem-hortifruti",
        label: "Calculadora de margem",
      },
      {
        href: "/ferramentas/simulador-desperdicio",
        label: "Simulador de desperdício",
      },
      {
        href: "/guias/fator-de-correcao-hortifruti",
        label: "Guia: fator de correção",
      },
    ],
  },
  {
    title: "Frescari",
    links: [
      { href: "/sobre", label: "Sobre" },
      { href: "/termos", label: "Termos de uso" },
      { href: "/privacidade", label: "Privacidade" },
    ],
  },
];

export function SiteFooter() {
  const pathname = usePathname();

  if (!isFooterVisible(pathname ?? "/")) {
    return null;
  }

  return (
    <footer className="border-t border-soil/8 bg-cream">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-6 py-12 md:px-8 lg:grid-cols-[1.2fr_2fr] lg:gap-16 lg:px-12">
        <div className="space-y-4">
          <BrandLogo size="sm" />
          <p className="max-w-xs text-sm leading-relaxed text-bark">
            Hortifruti direto do produtor para restaurantes, mercados e
            cozinhas.
          </p>
        </div>
        <nav
          aria-label="Links do rodapé"
          className="grid grid-cols-2 gap-8 sm:grid-cols-3"
        >
          {FOOTER_GROUPS.map((group) => (
            <div key={group.title} className="space-y-3">
              <p className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-soil">
                {group.title}
              </p>
              <ul className="space-y-1">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      className="inline-flex min-h-6 items-center py-1 text-sm text-bark transition-colors hover:text-forest"
                      href={link.href}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="border-t border-soil/8">
        <p className="mx-auto max-w-[1400px] px-6 py-5 font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-bark/60 md:px-8 lg:px-12">
          © {new Date().getFullYear()} Frescari · Marketplace B2B de hortifruti
        </p>
      </div>
    </footer>
  );
}
