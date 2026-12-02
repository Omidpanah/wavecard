import { Container } from "@/components/layout/container";
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqItems } from "@/features/faq";
import { GradientBars } from "./gradient-bars";

const titleId = "faq-title";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby={titleId}
      className="relative isolate mt-24 py-20 lg:mt-32 lg:py-28"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <GradientBars />
      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <span className="inline-flex rounded-full border border-trust/30 bg-trust/10 px-3 py-1 text-xs text-blue-200">
              سؤالات متداول
            </span>
            <h2
              id={titleId}
              className="mt-5 text-3xl leading-tight font-bold sm:text-4xl"
            >
              پاسخ سؤالات شما
            </h2>
            <p className="mt-5 max-w-md leading-8 text-white/60">
              هر آنچه پیش از خرید و فعال‌سازی گیفت کارت باید بدانید. اگر پاسخ
              سؤالتان را پیدا نکردید، پشتیبانی ما کنار شماست.
            </p>
          </div>

          <Accordion
            defaultValue={[faqItems[0].id]}
            // Closed answers stay in the HTML for search engines, and the
            // browser's find-in-page opens the matching item.
            hiddenUntilFound
            className="flex flex-col gap-3"
          >
            {faqItems.map(({ id, question, answer }) => (
              <AccordionItem key={id} value={id}>
                <AccordionTrigger>{question}</AccordionTrigger>
                <AccordionPanel>{answer}</AccordionPanel>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Container>
    </section>
  );
}
