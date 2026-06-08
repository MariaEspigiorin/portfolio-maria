import { ArrowUpRight } from "lucide-react";
import FadeIn from "../animations/FadeIn";
import MagneticButton from "../animations/MagneticButton";
import Reveal from "../animations/Reveal";

export default function ContactCTA() {
  return (
    <section
      data-theme="light"
      id="contato"
      className="relative overflow-hidden bg-[#F6F3ED] px-8 py-40"
    >
      {/* GRID DE FUNDO */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.045)_1px,transparent_1px)] bg-[size:90px_90px]" />

      {/* DECORAÇÕES */}
      <div className="absolute right-0 bottom-0 h-[600px] w-[600px] rounded-full bg-[#264D3E]/5 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1500px]">
        <div className="grid items-center gap-24 lg:grid-cols-[1fr_360px]">
          {/* TEXTO */}
          <div>
            <p className="font-body mb-8 text-xs font-bold uppercase tracking-[0.32em] text-[#264D3E]">
              Vamos criar algo excepcional
            </p>

            <h2 className="font-clash max-w-5xl text-6xl font-medium leading-[0.95] tracking-[-0.05em] text-[#171717] md:text-8xl">
              <Reveal>Tem um projeto</Reveal>
              <Reveal delay={0.08}>em mente?</Reveal>
              <Reveal delay={0.16}>Vamos transformar</Reveal>
              <Reveal delay={0.24}>em algo memorável.</Reveal>
            </h2>

            <FadeIn delay={0.2}>
              <p className="font-body mt-10 max-w-2xl text-lg leading-relaxed text-black/55">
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
                className="group inline-flex items-center gap-6 rounded-full bg-[#264D3E] px-10 py-7 font-body text-xs font-bold uppercase tracking-[0.22em] text-white transition-all duration-300 hover:scale-[1.02]"
              >
                Vamos conversar
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#264D3E] transition-transform duration-300 group-hover:rotate-45">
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
