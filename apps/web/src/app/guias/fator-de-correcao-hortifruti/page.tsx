import type { Metadata } from "next";
import Link from "next/link";

import { AnswerBlock } from "@/components/answer-block";
import { serializeJsonLd } from "@/lib/catalog-seo";
import {
  buildSeoMetadata,
  FOUNDER,
  getArticleJsonLd,
  getBreadcrumbJsonLd,
} from "@/lib/seo";

// Method only: the standard definition (gross weight / net weight) and
// examples computed from it. No table of "typical" factors per product:
// they vary with supplier, season and cut, and none here is verified.
// The 25% example matches calculateSellingPrice in lib/free-tools.ts.

const PAGE_PATH = "/guias/fator-de-correcao-hortifruti";
const TITLE = "Fator de correção de hortifruti: como calcular e usar";
const SEO_TITLE = "Fator de correção de hortifruti: como calcular";
const DESCRIPTION =
  "O que é o fator de correção, como medir o seu em 4 passos e como ele muda o custo real e o preço de venda de frutas, legumes e verduras.";
const PUBLISHED = "2026-12-09";

export const metadata: Metadata = buildSeoMetadata({
  title: `${SEO_TITLE} | Frescari`,
  description: DESCRIPTION,
  path: PAGE_PATH,
});

const STEPS = [
  {
    title: "Pese o produto como chegou",
    text: "Esse é o peso bruto: a caixa ou o maço inteiro, antes de limpar.",
  },
  {
    title: "Faça o pré-preparo de sempre",
    text: "Tire folhas, talos, cascas e partes danificadas do jeito que a sua cozinha ou a sua banca faz no dia a dia.",
  },
  {
    title: "Pese o que sobrou para usar ou vender",
    text: "Esse é o peso líquido, a parte aproveitável.",
  },
  {
    title: "Divida e repita",
    text: "Fator de correção = peso bruto ÷ peso líquido. Meça em dias e lotes diferentes e use a média, porque o resultado muda com o fornecedor, a época e o corte.",
  },
];

export default function FatorDeCorrecaoPage() {
  return (
    <main className="min-h-screen bg-cream">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd([
            getArticleJsonLd({
              dateModified: PUBLISHED,
              datePublished: PUBLISHED,
              description: DESCRIPTION,
              headline: TITLE,
              path: PAGE_PATH,
            }),
            getBreadcrumbJsonLd(PAGE_PATH, [
              { name: "Início", path: "/" },
              { name: "Ferramentas grátis", path: "/ferramentas" },
              { name: "Fator de correção", path: PAGE_PATH },
            ]),
          ]),
        }}
      />

      <section className="border-b border-soil/8 bg-sage/30">
        <div className="mx-auto flex max-w-[860px] flex-col gap-5 px-6 py-16 lg:py-20">
          <nav aria-label="Você está em" className="text-xs text-bark">
            <Link
              href="/ferramentas"
              className="inline-flex min-h-6 items-center py-1 font-semibold text-forest hover:underline"
            >
              Ferramentas grátis
            </Link>{" "}
            / Guia
          </nav>
          <h1 className="font-display text-4xl font-black leading-tight tracking-tight text-soil sm:text-5xl">
            {TITLE}
          </h1>
          <p className="text-lg leading-relaxed text-bark">
            Quem compra hortifruti paga pelo peso inteiro, mas só usa ou vende
            uma parte. O fator de correção mostra quanto você precisa comprar
            para ter a quantidade que realmente aproveita, e quanto cada quilo
            aproveitável custa de verdade.
          </p>
          <p className="text-xs text-bark/80">
            Por{" "}
            <Link href={FOUNDER.path} className="font-semibold hover:underline">
              {FOUNDER.name}
            </Link>
            , encarregado de hortifruti e fundador da Frescari · Publicado em{" "}
            <time dateTime={PUBLISHED}>9 de dezembro de 2026</time>
          </p>
        </div>
      </section>

      <div className="mx-auto flex max-w-[860px] flex-col gap-14 px-6 py-14">
        <AnswerBlock
          id="o-que-e"
          question="O que é o fator de correção?"
          example="você compra 10 kg de alface e, depois de limpar, sobram 7,5 kg aproveitáveis. O fator de correção é 10 ÷ 7,5 = 1,33, e a perda no pré-preparo é de 25%."
        >
          <p>
            É a divisão do peso bruto (como o produto chega) pelo peso líquido
            (o que sobra depois do pré-preparo). Um fator de 1,33 quer dizer que
            você precisa comprar 1,33 kg para ter 1 kg aproveitável.
          </p>
        </AnswerBlock>

        <section aria-labelledby="como-medir" className="space-y-6">
          <h2
            id="como-medir"
            className="font-display text-3xl font-bold text-soil"
          >
            Como medir o seu fator de correção em 4 passos
          </h2>
          <ol className="space-y-3">
            {STEPS.map((step, index) => (
              <li
                key={step.title}
                className="flex gap-4 rounded-[20px] border border-forest/15 bg-white p-5 shadow-sm"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest font-bold text-cream">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-semibold text-soil">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-bark">
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <p className="text-sm leading-relaxed text-bark">
            Use uma balança de cozinha conferida e pese sempre do mesmo jeito.
            Por isso este guia não traz uma tabela pronta: o fator da sua
            operação, medido por você, vale mais que uma média de outro lugar.
          </p>
        </section>

        <section aria-labelledby="custo-real" className="space-y-4">
          <h2
            id="custo-real"
            className="font-display text-3xl font-bold text-soil"
          >
            Como o fator de correção muda o custo real
          </h2>
          <p className="text-base leading-relaxed text-bark">
            O custo de cada quilo aproveitável é o preço de compra vezes o fator
            de correção. Ou, do mesmo jeito, o preço de compra dividido pela
            parte aproveitável.
          </p>
          <div className="rounded-[20px] bg-sage/40 px-5 py-4 text-sm leading-relaxed text-soil">
            <strong>Exemplo:</strong> a alface do exemplo acima custou R$ 6,00 o
            quilo. Com 75% aproveitável, cada quilo que vai para o prato ou para
            a banca custa R$ 6,00 ÷ 0,75 = <strong>R$ 8,00</strong>. Se você
            quer 30% de margem sobre o preço de venda, o preço fica em R$ 8,00 ÷
            0,70 = <strong>R$ 11,43</strong> o quilo.
          </div>
          <p className="text-base leading-relaxed text-bark">
            Formar preço em cima dos R$ 6,00 da nota, sem o fator de correção,
            faz a perda sair da sua margem sem você perceber.
          </p>
        </section>

        <section aria-labelledby="diferenca" className="space-y-4">
          <h2
            id="diferenca"
            className="font-display text-3xl font-bold text-soil"
          >
            Fator de correção e quebra são a mesma coisa?
          </h2>
          <p className="text-base leading-relaxed text-bark">
            Não. O fator de correção mede o que sai no pré-preparo: casca, talo,
            folha velha. A quebra também inclui o que estraga antes de ser usado
            ou vendido, como o produto que murchou na câmara ou passou do ponto
            na banca. Na prática, as duas perdas somadas são o que pesa no seu
            resultado.
          </p>
          <p className="text-base leading-relaxed text-bark">
            Para transformar o fator de correção em porcentagem de perda, use:
            perda = 1 − (1 ÷ fator). Um fator de 1,33 dá cerca de 25% (10 kg ÷
            7,5 kg é exatamente 25%).
          </p>
        </section>

        <section aria-labelledby="referencias" className="space-y-3">
          <h2
            id="referencias"
            className="font-display text-2xl font-bold text-soil"
          >
            Referências
          </h2>
          <p className="text-sm leading-relaxed text-bark">
            A definição de fator de correção como peso bruto dividido pelo peso
            líquido é a usada nos livros de técnica dietética, por exemplo:
          </p>
          <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-bark">
            <li>
              ORNELLAS, Lieselotte Hoeschl.{" "}
              <cite>Técnica dietética: seleção e preparo de alimentos</cite>.
              São Paulo: Atheneu.
            </li>
            <li>
              PHILIPPI, Sonia Tucunduva.{" "}
              <cite>Nutrição e técnica dietética</cite>. Barueri: Manole.
            </li>
          </ul>
        </section>

        <section className="flex flex-col items-start gap-5 rounded-[28px] bg-forest px-8 py-10 text-cream">
          <h2 className="font-display text-3xl font-bold">
            Faça a conta com os seus números
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-cream/80">
            Na calculadora de margem, coloque o custo de compra, a perda em
            porcentagem e a margem que você quer: ela devolve o preço de venda.
            No simulador, veja quanto a perda custa por mês e por ano.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/ferramentas/calculadora-margem-hortifruti"
              className="rounded-sm bg-cream px-6 py-3 text-sm font-bold uppercase tracking-wider text-forest transition-colors hover:bg-white"
            >
              Calculadora de margem
            </Link>
            <Link
              href="/ferramentas/simulador-desperdicio"
              className="rounded-sm border border-cream/40 px-6 py-3 text-sm font-bold uppercase tracking-wider text-cream transition-colors hover:bg-cream/10"
            >
              Simulador de desperdício
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
