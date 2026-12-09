import { Reveal } from "@/components/motion/Reveal";
import { ScrollWords } from "@/components/motion/ScrollWords";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { TextLink } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { photo } from "@/lib/photos";

export function IntroStatement() {
  const main = photo("home/intro-main.jpg");
  const detail = photo("home/intro-detail.jpg");
  return (
    <section className="overflow-hidden bg-ivory py-28 md:py-40">
      <div className="container-luxe grid items-center gap-16 lg:grid-cols-12 lg:gap-20">
        {/* Image composition */}
        <div className="relative pr-10 pb-16 sm:pr-24 lg:col-span-5 lg:pr-0 lg:pb-24">
          <ParallaxImage src={main.src} alt={main.alt} sizes="(min-width: 1024px) 34vw, 85vw" className="aspect-[4/5] w-full" />
          <div className="absolute right-0 bottom-0 w-[46%] border-[6px] border-ivory shadow-[0_30px_60px_-30px_rgba(23,23,23,0.45)] lg:-right-12">
            <ParallaxImage
              src={detail.src}
              alt={detail.alt}
              sizes="(min-width: 1024px) 18vw, 45vw"
              strength={16}
              className="aspect-[4/5] w-full"
            />
          </div>
          <span aria-hidden className="absolute top-6 -left-3 h-24 w-px bg-gold" />
        </div>

        <div className="lg:col-span-7">
          <Reveal>
            <p className="eyebrow mb-10 flex items-center gap-4 text-gold-ink">
              <span aria-hidden className="h-px w-10 bg-gold" />
              The Studio
            </p>
          </Reveal>
          <ScrollWords
            className="font-serif text-[2.1rem] leading-[1.18] text-charcoal md:text-[3.1rem] md:leading-[1.12]"
            text="We design homes the way architects think — from structure and light inward — so every room feels *composed, calm and entirely personal.*"
          />
          <Reveal className="mt-12 grid gap-10 text-stone sm:grid-cols-2" stagger={0.12}>
            <p>
              Mannat Space is an interior design studio serving homeowners across {siteConfig.serviceArea}. We bring
              planning, materials, lighting and craftsmanship together under one considered design language.
            </p>
            <p>
              From a single modular kitchen to a complete turnkey residence, each project begins with how you live —
              and ends with a space that tells your story.
            </p>
          </Reveal>
          <TextLink href="/about" className="mt-12 text-charcoal">
            Discover our approach
          </TextLink>
        </div>
      </div>
    </section>
  );
}
