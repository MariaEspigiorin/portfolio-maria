"use client";

import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useState } from "react";
import FadeIn from "../animations/FadeIn";
import Reveal from "../animations/Reveal";

const testimonials = [
  {
    initials: "CT",
    name: "Comercial Tropdan",
    role: "Comercial · Tropdan",
    text: "O site ficou top. Eu tentei de tudo no outro, mas sempre dava um ar de imagem com baixa qualidade. Esse ficou lindo.",
  },
  {
    initials: "AT",
    name: "Atendimento Tropdan",
    role: "Atendimento · Tropdan",
    text: "Cara, isso ficou muito bom. Se esse for o padrão das postagens futuras, está perfeito. Muito bom.",
  },
  {
    initials: "FB",
    name: "Farbenblind",
    role: "Cliente · Farbenblind",
    text: "Maria entendeu exatamente o que nossa marca precisava. O resultado ficou profissional, consistente e superou todas as expectativas.",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeTestimonial = testimonials[activeIndex];
  const currentTestimonialNumber = String(activeIndex + 1).padStart(2, "0");
  const totalTestimonials = String(testimonials.length).padStart(2, "0");

  function showPreviousTestimonial() {
    setActiveIndex((currentIndex) =>
      currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1,
    );
  }

  function showNextTestimonial() {
    setActiveIndex((currentIndex) =>
      currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1,
    );
  }

  return (
    <section
      data-theme="dark"
      className="relative overflow-hidden bg-[#050B09] px-5 py-20 text-white sm:px-6 md:px-8 md:py-32"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_40%,rgba(38,77,62,0.22),transparent_35%)]" />

      <FadeIn className="relative mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-[0.75fr_1fr] lg:gap-20">
        <div>
          <p className="font-body mb-8 text-xs font-bold uppercase tracking-[0.3em] text-white/35">
            Depoimentos
          </p>

          <h2 className="font-clash text-4xl font-medium leading-[1] tracking-[-0.03em] sm:text-5xl md:text-6xl">
            <Reveal>O que clientes</Reveal>
            <Reveal delay={0.08}>dizem sobre meu</Reveal>
            <Reveal delay={0.16}>
              <span className="italic text-white/65">trabalho.</span>
            </Reveal>
          </h2>
        </div>

        <div>
          <FadeIn delay={0.12}>
            <div className="rounded-[24px] border border-white/10 bg-white/[0.035] p-6 shadow-2xl shadow-black/20 sm:p-10 md:rounded-[32px]">
              <Quote size={38} className="text-[#5C7B68]" />

              <p className="font-body mt-8 max-w-2xl text-lg leading-relaxed text-white/75 sm:text-xl">
                {activeTestimonial.text}
              </p>

              <div className="mt-10 flex items-center gap-4 border-t border-white/10 pt-8">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/10 font-body text-sm font-bold text-white/70">
                  {activeTestimonial.initials}
                </div>

                <div>
                  <p className="font-body font-bold text-white">
                    {activeTestimonial.name}
                  </p>
                  <p className="font-body mt-1 text-sm text-white/40">
                    {activeTestimonial.role}
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>

          <div className="mt-8 flex flex-wrap items-center justify-end gap-4 sm:gap-5">
            <span className="font-body text-sm text-white/60">
              {currentTestimonialNumber}
            </span>
            <span className="h-px w-12 bg-white/20" />
            <span className="font-body text-sm text-white/30">
              {totalTestimonials}
            </span>

            <button
              type="button"
              aria-label="Depoimento anterior"
              data-cursor="Abrir"
              onClick={showPreviousTestimonial}
              className="ml-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 transition hover:bg-white hover:text-black"
            >
              <ChevronLeft size={16} />
            </button>

            <button
              type="button"
              aria-label="Próximo depoimento"
              data-cursor="Abrir"
              onClick={showNextTestimonial}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 transition hover:bg-white hover:text-black"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
