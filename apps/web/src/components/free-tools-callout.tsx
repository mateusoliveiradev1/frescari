import Link from "next/link";

const TOOLS = [
  {
    href: "/ferramentas/calculadora-margem-hortifruti",
    title: "Calculadora de margem com quebra",
    text: "Preço de venda de frutas, legumes e verduras considerando a perda, os custos extras e a margem que você quer.",
  },
  {
    href: "/ferramentas/simulador-desperdicio",
    title: "Simulador de desperdício",
    text: "Quanto o hortifruti que vai para o lixo custa por mês e por ano, e quanto você economiza reduzindo a perda.",
  },
];

// Links the two free tools from the commercial pages, so they are not
// reachable from a single hub link only.
export function FreeToolsCallout({ heading }: { heading: string }) {
  return (
    <section aria-labelledby="ferramentas-gratis" className="space-y-6">
      <h2
        id="ferramentas-gratis"
        className="font-display text-3xl font-bold text-soil sm:text-4xl"
      >
        {heading}
      </h2>
      <ul className="grid gap-4 sm:grid-cols-2">
        {TOOLS.map((tool) => (
          <li key={tool.href}>
            <Link
              href={tool.href}
              className="flex h-full flex-col gap-2 rounded-[24px] border border-soil/10 bg-white p-6 shadow-sm transition-colors hover:border-forest/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
            >
              <span className="font-display text-xl font-bold text-soil">
                {tool.title}
              </span>
              <span className="text-sm leading-relaxed text-bark">
                {tool.text}
              </span>
              <span className="mt-auto pt-2 text-sm font-semibold text-forest">
                Usar grátis, sem cadastro →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
