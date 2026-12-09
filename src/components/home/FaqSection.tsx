import { Plus } from "lucide-react";
import { faqs } from "@/data/home";
import { JsonLd } from "@/components/seo/JsonLd";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { photo } from "@/lib/photos";

/** Native <details> accordion — accessible and works without JavaScript. */
export function FaqSection() {
  return (
    <section className="bg-ivory py-28 md:py-40" aria-labelledby="faq-heading">
      <div className="container-luxe grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading eyebrow="FAQs" title={<span id="faq-heading">Questions, answered.</span>} />
          <ParallaxImage
            src={photo("home/faq.jpg").src}
            alt={photo("home/faq.jpg").alt}
            sizes="(min-width: 1024px) 30vw, 100vw"
            className="mt-12 hidden aspect-[4/5] w-full max-w-sm lg:block"
          />
        </div>
        <div className="lg:col-span-8">
          {faqs.map((f) => (
            <details key={f.question} className="group border-b border-charcoal/12 py-7 first:border-t">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left">
                <h3 className="font-serif text-2xl md:text-[1.9rem]">{f.question}</h3>
                <span className="grid h-10 w-10 shrink-0 place-items-center border border-charcoal/15 transition-all duration-500 group-open:rotate-45 group-open:border-gold group-open:bg-gold">
                  <Plus className="h-4 w-4" aria-hidden />
                </span>
              </summary>
              <p className="mt-5 max-w-2xl text-stone">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }}
      />
    </section>
  );
}
