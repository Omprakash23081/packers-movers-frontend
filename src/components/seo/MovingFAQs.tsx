import FAQSchema from './FAQSchema';

type Question = { question: string; answer: string };

export default function MovingFAQs({ faqs }: { faqs: Question[] }) {
  return (
    <section id="faq" className="mx-auto w-full max-w-4xl px-4 py-12">
      <FAQSchema faqs={faqs} />
      <h2 className="mb-8 text-3xl font-bold">Frequently asked questions</h2>
      <div className="space-y-4">
        {faqs.map(({ question, answer }, index) => (
          <details key={question} open={index === 0} className="rounded-2xl border border-border bg-section/50 p-5">
            <summary className="cursor-pointer text-lg font-semibold marker:text-primary">{question}</summary>
            <p className="mt-3 leading-relaxed text-muted-foreground">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
