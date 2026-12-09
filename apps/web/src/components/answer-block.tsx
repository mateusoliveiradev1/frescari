import type { ReactNode } from "react";

// A short, visible answer to the question the page exists for: the
// question as a heading, two or three plain sentences, a worked example
// with real numbers. Search snippets and AI answers quote passages like
// this one. Only facts the platform does today belong here.
export function AnswerBlock({
  id,
  question,
  children,
  example,
}: {
  id: string;
  question: string;
  children: ReactNode;
  example?: ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className="rounded-[28px] border border-forest/20 bg-white p-6 shadow-sm sm:p-8"
    >
      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-forest">
        Resposta rápida
      </p>
      <h2
        id={id}
        className="mt-2 font-display text-2xl font-bold text-soil sm:text-3xl"
      >
        {question}
      </h2>
      <div className="mt-4 space-y-3 text-base leading-relaxed text-bark">
        {children}
      </div>
      {example ? (
        <p className="mt-4 rounded-[18px] bg-sage/40 px-4 py-3 text-sm leading-relaxed text-soil">
          <strong>Exemplo:</strong> {example}
        </p>
      ) : null}
    </section>
  );
}
