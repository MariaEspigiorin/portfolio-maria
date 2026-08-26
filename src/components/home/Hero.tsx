import { ArrowDown, ArrowUpRight } from "lucide-react";
import FadeIn from "../animations/FadeIn";
import MagneticButton from "../animations/MagneticButton";
import Reveal from "../animations/Reveal";
import ClientsMarquee from "./ClientsMarquee";
import OrbitLogo from "./OrbitLogo";

export default function Hero() {
  return (
    <section
      data-theme="light"
      className="relative flex min-h-svh flex-col justify-between overflow-hidden bg-[#F6F3ED] px-5 pt-28 sm:px-6 md:min-h-screen md:px-8 md:pt-34"
    >
      {/* Background Grids */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.045)_1px,transparent_1px)] bg-[size:120px_120px]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.10] [background-image:radial-gradient(#111_0.6px,transparent_0.6px)] [background-size:6px_6px]" />

      {/* Conteúdo Principal Protegido pela Largura Máxima */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1500px] flex-1 flex-col justify-between">
        {/* Grid Superior: Textos e OrbitLogo */}
        <div className="grid grid-cols-1 items-center gap-8 pt-4 md:gap-20 md:pt-10 xl:grid-cols-[1.05fr_0.95fr]">
          <div>
            <FadeIn animateOnMount>
              <div className="mb-7 inline-flex max-w-full items-center gap-2 rounded-full border border-black/15 bg-[#F6F3ED]/80 px-3 py-2 font-body text-[9px] font-bold uppercase tracking-[0.08em] text-black/70 min-[390px]:gap-3 min-[390px]:text-[10px] min-[390px]:tracking-[0.12em] sm:text-xs md:mb-12 md:px-5 md:tracking-[0.25em]">
                <span className="h-2 w-2 rounded-full bg-[#5C7B68]" />
                Disponível para projetos
              </div>
            </FadeIn>

            <h1 className="font-clash max-w-5xl text-[46px] font-medium leading-[0.95] tracking-[-0.04em] text-[#171717] min-[390px]:text-[52px] md:text-[78px] md:leading-[1] md:tracking-[-0.025em] lg:text-[92px]">
              <span className="md:hidden">
                <Reveal animateOnMount>Estratégia,</Reveal>
                <Reveal animateOnMount delay={0.08}>design e</Reveal>
                <Reveal animateOnMount delay={0.16}>tecnologia</Reveal>
                <Reveal animateOnMount delay={0.24}>
                  <span className="font-normal italic text-[#264D3E]">
                    para marcas
                  </span>
                </Reveal>
                <Reveal animateOnMount delay={0.32}>
                  <span className="font-normal italic text-[#264D3E]">
                    com propósito.
                  </span>
                </Reveal>
              </span>

              <span className="hidden md:block">
                <Reveal animateOnMount>Estratégia, design</Reveal>
                <Reveal animateOnMount delay={0.08}>
                  e tecnologia{" "}
                  <span className="font-normal italic text-[#264D3E]">para</span>
                </Reveal>
                <Reveal animateOnMount delay={0.16}>
                  <span className="font-normal italic text-[#264D3E]">
                    marcas com propósito.
                  </span>
                </Reveal>
              </span>
            </h1>

            <p className="font-body mt-7 max-w-xl text-base leading-relaxed text-black/60 md:mt-10 md:text-lg">
              Crio identidades, sites, aplicativos e sistemas digitais que
              conectam design, produto e tecnologia.
            </p>

            <div className="mt-8 flex flex-col items-start gap-4 min-[430px]:flex-row min-[430px]:items-center min-[430px]:gap-6 md:mt-14 md:gap-12">
              <FadeIn animateOnMount delay={0.28}>
                <MagneticButton className="inline-flex">
                  <a
                    href="#projetos"
                    data-cursor="Ver"
                    className="group inline-flex items-center gap-3 rounded-full bg-[#264D3E] px-6 py-4 font-body text-xs font-bold uppercase tracking-wide text-white sm:px-8 sm:text-sm md:gap-4"
                  >
                    Ver projetos
                    <ArrowUpRight
                      size={17}
                      className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </a>
                </MagneticButton>
              </FadeIn>

              <FadeIn animateOnMount delay={0.36}>
                <MagneticButton className="inline-flex">
                  <a
                    href="#sobre"
                    data-cursor="Abrir"
                    className="font-body inline-flex items-center gap-3 text-sm font-bold uppercase tracking-wide"
                  >
                    Sobre mim
                    <span className="h-3 w-3 rounded-full bg-[#4F7D95]" />
                  </a>
                </MagneticButton>
              </FadeIn>
            </div>
          </div>

          <FadeIn
            animateOnMount
            delay={0.25}
            className="relative z-10 justify-self-center xl:justify-self-end"
          >
            <OrbitLogo />
          </FadeIn>
        </div>

        {/* Seção Inferior: Clientes (Agora perfeitamente alinhada dentro do max-w) */}
        <div className="mt-8 flex w-full items-end justify-between pb-8 md:mt-20 md:pb-10">
          <div>
            <p className="font-body mb-4 text-[10px] font-bold uppercase tracking-[0.18em] text-black/65 md:mb-6 md:text-xs md:tracking-[0.22em]">
              Marcas que confiam no meu trabalho
            </p>

            <ClientsMarquee />
          </div>

          <FadeIn animateOnMount delay={0.42}>
            <MagneticButton className="hidden lg:flex">
              <a
                href="#projetos"
                data-cursor="Abrir"
                className="font-body flex items-center gap-5 text-xs font-bold uppercase tracking-[0.22em] text-black/55"
              >
                Role para explorar
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-black/25">
                  <ArrowDown size={18} />
                </span>
              </a>
            </MagneticButton>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
