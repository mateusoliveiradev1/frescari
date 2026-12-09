import type { Metadata } from "next";
import Link from "next/link";

import { serializeJsonLd } from "@/lib/catalog-seo";
import {
  buildCanonicalUrl,
  buildSeoMetadata,
  getBreadcrumbJsonLd,
} from "@/lib/seo";

const PAGE_PATH = "/ferramentas";
const TITLE = "Ferramentas grátis para quem compra hortifruti";
const DESCRIPTION =
  "Calculadora de margem com quebra e simulador de desperdício para restaurantes, mercados e cozinhas. Grátis, sem cadastro.";

export const metadata: Metadata = buildSeoMetadata({
  title: `${TITLE} | Frescari`,
  description: DESCRIPTION,
  path: PAGE_PATH,
});

const TOOLS = [
  {
    href: "/ferramentas/calculadora-margem-hortifruti",
    title: "Calculadora de margem com quebra",
    text: "Por quanto vender cada produto para manter a margem mesmo com a quebra.",
    question: "Para quem revende ou usa hortifruti no cardápio",
    detail:
      "Você informa o custo de compra, a quebra esperada, outros custos por unidade e a margem que quer ter. A calculadora mostra o custo real de cada unidade que chega à venda e o preço para manter a margem. Com 10% de quebra, cada real comprado rende só 90 centavos vendáveis, e o preço precisa cobrir essa diferença.",
  },
  {
    href: "/ferramentas/simulador-desperdicio",
    title: "Simulador de desperdício",
    text: "Quanto o hortifruti que vai para o lixo custa por mês e por ano, e quanto você economiza reduzindo a perda.",
    question: "Para cozinhas que querem medir a perda",
    detail:
      "Você informa quanto gasta por semana com frutas, legumes e verduras, quanto disso se perde hoje e a meta de perda que quer alcançar. O simulador transforma as porcentagens em reais por mês e por ano e mostra quanto sobra no caixa se a perda cair até a meta.",
  },
];

const structuredData = [
  {
    "@context": "https://schema.org",
    "@id": `${buildCanonicalUrl(PAGE_PATH)}#webpage`,
    "@type": "CollectionPage",
    description: DESCRIPTION,
    inLanguage: "pt-BR",
    isPartOf: { "@id": `${buildCanonicalUrl("/")}#website` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: TOOLS.map((tool, index) => ({
        "@type": "ListItem",
        name: tool.title,
        position: index + 1,
        url: buildCanonicalUrl(tool.href),
      })),
    },
    name: TITLE,
    url: buildCanonicalUrl(PAGE_PATH),
  },
  getBreadcrumbJsonLd(PAGE_PATH, [
    { name: "Início", path: "/" },
    { name: "Ferramentas", path: PAGE_PATH },
  ]),
];

export default function ToolsHubPage() {
  return (
    <main className="min-h-screen bg-cream">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />
      <section className="border-b border-soil/8 bg-sage/30">
        <div className="mx-auto flex max-w-[1100px] flex-col gap-6 px-6 py-14 lg:px-12 lg:py-20">
          <h1 className="max-w-3xl font-display text-4xl font-black leading-tight tracking-tight text-soil sm:text-5xl">
            {TITLE}
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-bark">
            Contas rápidas para restaurantes, mercados e cozinhas. Sem cadastro:
            o cálculo roda no seu navegador e nada é enviado nem salvo.
          </p>
        </div>
      </section>

      <div className="mx-auto flex max-w-[1100px] flex-col gap-16 px-6 py-14 lg:px-12">
        <ul className="grid gap-4 sm:grid-cols-2">
          {TOOLS.map((tool) => (
            <li key={tool.href}>
              <Link
                href={tool.href}
                className="flex h-full flex-col gap-2 rounded-[24px] border border-soil/10 bg-white p-6 shadow-sm transition-colors hover:border-forest/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
              >
                <h2 className="font-display text-2xl font-bold text-soil">
                  {tool.title}
                </h2>
                <p className="text-sm leading-relaxed text-bark">{tool.text}</p>
                <span className="mt-auto pt-2 text-sm font-bold text-forest">
                  Usar agora →
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <section aria-labelledby="como-ajudam" className="space-y-8">
          <h2
            id="como-ajudam"
            className="font-display text-3xl font-bold text-soil sm:text-4xl"
          >
            O que cada ferramenta responde
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {TOOLS.map((tool) => (
              <article
                key={tool.href}
                className="space-y-3 rounded-[24px] border border-forest/15 bg-sage/25 p-6"
              >
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-forest">
                  {tool.question}
                </p>
                <h3 className="font-display text-xl font-bold text-soil">
                  {tool.title}
                </h3>
                <p className="text-sm leading-relaxed text-bark">
                  {tool.detail}
                </p>
              </article>
            ))}
          </div>
        </section>

        <p className="text-sm leading-relaxed text-bark">
          Guia:{" "}
          <Link
            href="/guias/fator-de-correcao-hortifruti"
            className="font-semibold text-forest hover:underline"
          >
            fator de correção de hortifruti, como calcular e usar
          </Link>
          , para descobrir a quebra que vai na calculadora.
        </p>

        <section className="space-y-3 text-sm leading-relaxed text-bark">
          <h2 className="font-display text-2xl font-bold text-soil">
            Por que a Frescari oferece isso de graça
          </h2>
          <p>
            Quebra e desperdício pesam no custo de quem trabalha com hortifruti.
            Na Frescari você compra direto do produtor, vê a data de colheita de
            cada lote e escolhe o dia da entrega, o que ajuda a comprar só o que
            vai usar.{" "}
            <Link
              className="font-semibold text-forest hover:underline"
              href="/para-restaurantes"
            >
              Veja como comprar
            </Link>{" "}
            ou{" "}
            <Link
              className="font-semibold text-forest hover:underline"
              href="/catalogo"
            >
              abra o catálogo
            </Link>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
