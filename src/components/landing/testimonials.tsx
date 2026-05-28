import { SectionHeading } from "./section-heading";

const testimonials = [
  {
    quote:
      "We use ExplainMyCode AI as the first reviewer for AI-generated pull requests. It catches architecture drift before it hits a senior engineer.",
    name: "Maya Chen",
    role: "VP Engineering, Northstar Cloud",
  },
  {
    quote:
      "The repo chat is the fastest way for new engineers to understand a generated codebase without trusting the README blindly.",
    name: "Julian Reed",
    role: "Principal Architect, Atlas Works",
  },
  {
    quote:
      "It gives our product teams a language for technical debt. Scores, paths, and fixes make the conversation concrete.",
    name: "Priya Raman",
    role: "CTO, VectorLane",
  },
];

export function Testimonials() {
  return (
    <section className="section-shell">
      <div className="container">
        <SectionHeading
          eyebrow="Enterprise signal"
          title="Built for teams that ship with AI and still care about systems."
          description="Fake testimonials for the demo, shaped around real buyer concerns: review load, onboarding, and merge confidence."
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.name}
              className="rounded-xl border border-border bg-cream/75 p-6 shadow-sm"
            >
              <blockquote className="text-base leading-8 text-navy">
                &quot;{testimonial.quote}&quot;
              </blockquote>
              <figcaption className="mt-6 border-t border-border pt-4">
                <p className="font-semibold text-navy">{testimonial.name}</p>
                <p className="mt-1 text-sm text-muted">{testimonial.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
