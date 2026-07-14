import { ArrowUpRight } from "lucide-react";
import FadeIn from "../animations/FadeIn";
import MagneticButton from "../animations/MagneticButton";
import Reveal from "../animations/Reveal";

export default function ContactCTA() {
  return (
    <section
      data-theme="light"
      id="contato"
      className="relative overflow-hidden bg-[#F6F3ED] px-5 py-24 sm:px-6 md:px-8 md:py-40"
    >
      {/* GRID DE FUNDO */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.045)_1px,transparent_1px)] bg-[size:90px_90px]" />

      {/* DECORAÇÕES */}
      <div className="absolute bottom-0 right-0 h-[260px] w-[260px] rounded-full bg-[#264D3E]/5 blur-3xl md:h-[600px] md:w-[600px] md:blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1500px]">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_360px] lg:gap-24">
          {/* TEXTO */}
          <div>
            <p className="font-body mb-8 text-[10px] font-bold uppercase tracking-[0.24em] text-[#264D3E] sm:text-xs sm:tracking-[0.32em]">
              Vamos criar algo excepcional
            </p>

            <h2 className="font-clash max-w-5xl text-[42px] font-medium leading-[1] tracking-[-0.04em] text-[#171717] sm:text-5xl md:text-8xl md:leading-[0.95] md:tracking-[-0.05em]">
              <Reveal>Tem um projeto</Reveal>
              <Reveal delay={0.08}>em mente?</Reveal>
              <Reveal delay={0.16}>Vamos transformar</Reveal>
              <Reveal delay={0.24}>em algo memorável.</Reveal>
            </h2>

            <FadeIn delay={0.2}>
              <p className="font-body mt-8 max-w-2xl text-base leading-relaxed text-black/55 md:mt-10 md:text-lg">
                Estou disponível para projetos de branding, web design, UI/UX e
                desenvolvimento front-end com direção visual estratégica.
              </p>
            </FadeIn>
          </div>

          {/* BOTÃO */}
          <div className="flex justify-start lg:justify-end">
            <MagneticButton className="inline-flex">
              <a
                href="mailto:maria.espigiorin@gmail.com"
                data-cursor="Contato"
                className="group inline-flex w-full items-center justify-between gap-4 rounded-full bg-[#264D3E] px-6 py-5 font-body text-xs font-bold uppercase tracking-[0.14em] text-white transition-all duration-300 hover:scale-[1.02] min-[430px]:w-auto sm:gap-6 sm:px-10 sm:py-7 sm:tracking-[0.22em]"
              >
                Vamos conversar
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#264D3E] transition-transform duration-300 group-hover:rotate-45 sm:h-14 sm:w-14">
                  <ArrowUpRight size={18} />
                </span>
              </a>
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
