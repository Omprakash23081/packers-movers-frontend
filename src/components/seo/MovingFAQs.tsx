import FAQSchema from './FAQSchema';

type Question = { question: string; answer: string };

export default function MovingFAQs({ faqs }: { faqs: Question[] }) {
  return (
    <section id="faq" className="mx-auto w-full max-w-[1344px] px-5 pt-4 pb-6 sm:py-10 lg:py-14 lg:px-10">
      <FAQSchema faqs={faqs} />
      <h2 className="mb-4 text-balance text-[clamp(1.125rem,5.4vw,1.375rem)] font-bold leading-tight sm:mb-6 sm:text-3xl">Frequently asked questions</h2>
      <div className="max-w-4xl space-y-2.5 sm:space-y-4">
        {faqs.map(({ question, answer }, index) => (
          <details key={question} open={index === 0} className="rounded-xl border border-border bg-section/50 px-3.5 sm:rounded-2xl sm:p-5">
            <summary className="cursor-pointer py-3 text-[15px] font-semibold leading-5 marker:text-primary sm:py-0 sm:text-lg">{question}</summary>
            <p className="pb-3 text-sm leading-relaxed text-slate-300 sm:mt-3 sm:pb-0 sm:text-base sm:leading-relaxed sm:text-muted-foreground">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
