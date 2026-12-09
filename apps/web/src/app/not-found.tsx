import type { Metadata } from "next";
import Link from "next/link";

// Without this file a 404 inherited the root layout's metadata: the home
// title, a canonical to the home page and "index, follow" next to Next's
// own "noindex". It names itself here, and stays out of the index.
export const metadata: Metadata = {
  alternates: { canonical: null },
  description: "A página que você procurou não existe ou mudou de endereço.",
  openGraph: null,
  // null clears the layout's "index, follow"; Next adds its own
  // "noindex" to every 404, so exactly one robots tag remains.
  robots: null,
  title: "Página não encontrada | Frescari",
};

const links = [
  { href: "/", label: "Início" },
  { href: "/catalogo", label: "Catálogo" },
  { href: "/para-restaurantes", label: "Para restaurantes" },
  { href: "/para-produtores", label: "Para produtores" },
  { href: "/ferramentas", label: "Ferramentas grátis" },
];

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center bg-cream px-6 py-16 lg:px-12">
      <div className="mx-auto w-full max-w-2xl space-y-6">
        <p className="font-sans text-xs font-bold uppercase tracking-[0.18em] text-forest/70">
          Erro 404
        </p>
        <h1 className="font-display text-4xl font-black tracking-[-0.04em] text-soil sm:text-5xl">
          Página não encontrada
        </h1>
        <p className="font-sans text-base leading-7 text-soil/80">
          O endereço que você abriu não existe ou mudou de lugar. Escolha um
          caminho abaixo.
        </p>
        <ul className="flex flex-wrap gap-3">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                className="inline-flex min-h-11 items-center rounded-full border border-forest/20 bg-white/70 px-5 font-sans text-sm font-semibold text-forest transition-colors hover:border-forest hover:bg-forest hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
                href={link.href}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
