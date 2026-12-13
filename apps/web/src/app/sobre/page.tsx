import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { serializeJsonLd } from "@/lib/catalog-seo";
import {
  buildSeoMetadata,
  FOUNDER,
  getAboutPageJsonLd,
  getBreadcrumbJsonLd,
  getFounderJsonLd,
} from "@/lib/seo";

// The founder's own story. Every fact here came from him: his name, his
// town, his job in a supermarket produce section, why he built Frescari.
// The employer is deliberately not named. Platform facts below match
// /para-produtores and /catalogo. Don't add numbers or claims he didn't give.

const PAGE_PATH = FOUNDER.path;
const DESCRIPTION =
  "Mateus Oliveira, de Pirangi (SP), encarregado de hortifruti em supermercado, criou a Frescari para aproximar quem planta de quem compra.";

export const metadata: Metadata = buildSeoMetadata({
  title: "Quem criou a Frescari e por quê | Frescari",
  description: DESCRIPTION,
  path: PAGE_PATH,
});

const WHAT_I_SEE = [
  {
    title: "O produto chega cansado",
    text: "Quanto mais mãos e mais quilômetros entre a colheita e a gôndola, menos dias de vida sobram para quem vai vender ou cozinhar.",
  },
  {
    title: "A quebra come a margem",
    text: "Cada caixa que estraga já foi paga. No fim do mês, a perda pesa no resultado de quem compra, e quase ninguém faz essa conta com calma.",
  },
  {
    title: "O produtor fica longe de quem compra",
    text: "Tem gente plantando bem a poucos quilômetros de um restaurante, sem um caminho simples para vender direto e mostrar o próprio trabalho.",
  },
];

const HOW_FRESCARI_HELPS = [
  "Cada lote mostra quem produziu e a data de colheita.",
  "O preço é definido pelo próprio produtor, e quem compra vê o preço por quilo, caixa ou unidade.",
  "Em itens por quilo, só o peso real é cobrado.",
  "Lotes nas últimas 24 horas de validade ficam 40% mais baratos, para não irem para o lixo.",
  "A entrega é feita pelo produtor, e o frete fica inteiro com ele.",
  "Sem mensalidade: a Frescari fica com 10% do valor dos produtos, só quando há venda.",
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-cream">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd([
            getAboutPageJsonLd(DESCRIPTION),
            getFounderJsonLd(),
            getBreadcrumbJsonLd(PAGE_PATH, [
              { name: "Início", path: "/" },
              { name: "Sobre", path: PAGE_PATH },
            ]),
          ]),
        }}
      />

      <section className="border-b border-soil/8 bg-sage/30">
        <div className="mx-auto grid max-w-[1100px] items-center gap-10 px-6 py-16 lg:grid-cols-[1.4fr_1fr] lg:gap-16 lg:px-12 lg:py-24">
          <div className="flex flex-col gap-6">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-forest/20 bg-forest/10 px-3 py-1.5">
              <span className="h-2 w-2 rounded-full bg-forest" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-forest">
                Sobre a Frescari
              </span>
            </div>
            <h1 className="font-display text-4xl font-black leading-tight tracking-tight text-soil sm:text-6xl">
              Feita por quem vive o hortifruti todo dia
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-bark">
              A Frescari nasceu do lado de dentro da gôndola: de quem confere a
              mercadoria que chega, escolhe o que vai para a exposição e vê, no
              fim do dia, o que não deu para vender.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/para-restaurantes"
                className="rounded-sm bg-forest px-6 py-3 text-sm font-bold uppercase tracking-wider text-cream transition-colors hover:bg-forest/90"
              >
                Sou comprador
              </Link>
              <Link
                href="/para-produtores"
                className="rounded-sm border border-forest/30 px-6 py-3 text-sm font-bold uppercase tracking-wider text-forest transition-colors hover:bg-forest/5"
              >
                Sou produtor
              </Link>
            </div>
          </div>

          <figure className="mx-auto w-full max-w-[320px] lg:max-w-none">
            <div className="overflow-hidden rounded-[28px] border border-forest/15 bg-white p-2 shadow-sm">
              <Image
                src={FOUNDER.image}
                alt="Mateus Oliveira, fundador da Frescari"
                width={600}
                height={760}
                sizes="(min-width: 1024px) 380px, 320px"
                priority
                className="h-auto w-full rounded-[22px] object-cover"
              />
            </div>
            <figcaption className="mt-3 text-center text-sm text-bark">
              <span className="font-semibold text-soil">{FOUNDER.name}</span>
              <br />
              Fundador · {FOUNDER.homeTown}, {FOUNDER.state}
            </figcaption>
          </figure>
        </div>
      </section>

      <div className="mx-auto flex max-w-[1100px] flex-col gap-20 px-6 py-16 lg:px-12">
        <section aria-labelledby="quem-sou" className="max-w-3xl space-y-5">
          <h2
            id="quem-sou"
            className="font-display text-3xl font-bold text-soil sm:text-4xl"
          >
            Quem está por trás
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-bark sm:text-lg">
            <p>
              Eu sou o Mateus Oliveira, de Pirangi, no interior de São Paulo.
              Trabalho como encarregado do setor de hortifruti de uma grande
              rede de supermercados.
            </p>
            <p>
              É um trabalho que ensina a olhar fruta, legume e verdura com
              atenção: o ponto certo de cada produto, o que aguenta mais um dia
              na banca, o que precisa sair rápido. E ensina, principalmente, que
              cada perda tem um custo, para quem vende e para quem plantou.
            </p>
          </div>
        </section>

        <section aria-labelledby="o-que-vejo" className="space-y-8">
          <h2
            id="o-que-vejo"
            className="font-display text-3xl font-bold text-soil sm:text-4xl"
          >
            A dor que eu vejo de perto
          </h2>
          <ul className="grid gap-4 sm:grid-cols-3">
            {WHAT_I_SEE.map((item) => (
              <li
                key={item.title}
                className="rounded-[24px] border border-forest/15 bg-white p-6 shadow-sm"
              >
                <h3 className="font-display text-xl font-bold text-soil">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-bark">
                  {item.text}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="por-que"
          className="rounded-[28px] border border-forest/20 bg-white p-8 shadow-sm sm:p-12"
        >
          <h2
            id="por-que"
            className="font-display text-3xl font-bold text-soil sm:text-4xl"
          >
            Por que eu criei a Frescari
          </h2>
          <blockquote className="mt-6 border-l-4 border-forest pl-6 font-display text-2xl leading-snug text-soil sm:text-3xl">
            Eu quero ajudar a resolver uma dor real, que eu vejo todos os dias
            no meu trabalho.
          </blockquote>
          <div className="mt-6 max-w-3xl space-y-4 text-base leading-relaxed text-bark sm:text-lg">
            <p>
              A Frescari é a forma que encontrei de encurtar esse caminho. Um
              lugar onde o restaurante, o mercado e a cozinha da região compram
              direto de quem planta, sabendo quando foi colhido e quem produziu.
              E onde o produtor vende pelo preço que ele mesmo define, para quem
              está perto.
            </p>
            <p>
              Menos intermediários, produto mais fresco, menos coisa indo para o
              lixo. É simples de dizer e difícil de fazer, e é exatamente por
              isso que vale a pena tentar.
            </p>
          </div>
        </section>

        <section aria-labelledby="como" className="space-y-8">
          <h2
            id="como"
            className="font-display text-3xl font-bold text-soil sm:text-4xl"
          >
            Como a Frescari funciona na prática
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {HOW_FRESCARI_HELPS.map((item) => (
              <li
                key={item}
                className="flex gap-3 rounded-[18px] bg-sage/40 px-5 py-4 text-sm leading-relaxed text-soil"
              >
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-forest"
                />
                {item}
              </li>
            ))}
          </ul>
          <p className="max-w-3xl text-sm leading-relaxed text-bark">
            E para quem compra, a Frescari oferece duas{" "}
            <Link
              href="/ferramentas"
              className="font-semibold text-forest hover:underline"
            >
              ferramentas grátis
            </Link>{" "}
            que nasceram da rotina do setor: a calculadora de margem com quebra
            e o simulador de desperdício.
          </p>
        </section>

        <section aria-labelledby="agora" className="max-w-3xl space-y-4">
          <h2
            id="agora"
            className="font-display text-3xl font-bold text-soil sm:text-4xl"
          >
            Onde estamos agora
          </h2>
          <p className="text-base leading-relaxed text-bark sm:text-lg">
            A Frescari está começando. Os primeiros produtores estão cadastrando
            a oferta, e cada um que entra agora ajuda a construir a plataforma
            junto comigo. Se você planta ou compra hortifruti, o seu retorno
            vale muito nesta fase.
          </p>
        </section>

        <section className="flex flex-col items-start gap-5 rounded-[28px] bg-forest px-8 py-10 text-cream sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <h2 className="font-display text-3xl font-bold">
              Vamos encurtar esse caminho juntos
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-cream/80">
              Criar a conta é grátis, para quem vende e para quem compra.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/para-produtores"
              className="rounded-sm bg-cream px-6 py-3 text-sm font-bold uppercase tracking-wider text-forest transition-colors hover:bg-white"
            >
              Sou produtor
            </Link>
            <Link
              href="/para-restaurantes"
              className="rounded-sm border border-cream/40 px-6 py-3 text-sm font-bold uppercase tracking-wider text-cream transition-colors hover:bg-cream/10"
            >
              Sou comprador
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
