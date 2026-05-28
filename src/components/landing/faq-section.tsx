import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { SectionHeading } from "./section-heading";

const faqs = [
  {
    q: "Does ExplainMyCode AI run real analysis?",
    a: "This build includes deterministic simulated analysis and production-shaped API boundaries. Add provider keys and persistence to turn on live AI-backed report generation.",
  },
  {
    q: "Can it analyze ZIP uploads and GitHub repositories?",
    a: "Yes. ZIP uploads are parsed with graceful validation. GitHub URLs are accepted through the same analyzer contract and can be extended with OAuth app installation.",
  },
  {
    q: "Which AI providers are supported?",
    a: "The service layer supports OpenAI and Anthropic through a provider abstraction, with deterministic fallback responses when keys are not configured.",
  },
  {
    q: "Is the dashboard deployable on Vercel?",
    a: "Yes. The app is structured for Vercel and Neon PostgreSQL with Prisma schema, environment examples, SEO files, and route handlers.",
  },
];

export function FAQSection() {
  return (
    <section id="faq" className="section-shell border-y border-border bg-cream/40">
      <div className="container">
        <SectionHeading
          eyebrow="FAQ"
          title="Designed for production teams, safe for local demos."
          description="The app avoids frontend crashes and uses readable fallbacks when external keys or uploads are unavailable."
        />
        <Accordion type="single" collapsible className="mx-auto mt-10 max-w-3xl">
          {faqs.map((faq, index) => (
            <AccordionItem key={faq.q} value={`item-${index}`}>
              <AccordionTrigger>{faq.q}</AccordionTrigger>
              <AccordionContent>{faq.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
