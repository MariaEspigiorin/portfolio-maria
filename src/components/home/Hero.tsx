import { ArrowDown, ArrowUpRight } from "lucide-react";
import FadeIn from "../animations/FadeIn";
import MagneticButton from "../animations/MagneticButton";
import Reveal from "../animations/Reveal";
import OrbitLogo from "./OrbitLogo";

const clients = [
  "Tropdan",
  "Farbenblind",
  "Agência Colapso",
  "Mercado Galera",
  "GSC",
];

export default function Hero() {
  return (
    <section
      data-theme="light"
      className="relative min-h-screen overflow-hidden bg-[#F6F3ED] px-8 pt-34 flex flex-col justify-between"
    >
      {/* Background Grids */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.045)_1px,transparent_1px)] bg-[size:120px_120px]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.10] [background-image:radial-gradient(#111_0.6px,transparent_0.6px)] [background-size:6px_6px]" />

      {/* Conteúdo Principal Protegido pela Largura Máxima */}
      <div className="relative mx-auto w-full max-w-[1500px] flex-1 flex flex-col justify-between z-10">
        {/* Grid Superior: Textos e OrbitLogo */}
        <div className="grid grid-cols-1 items-center gap-20 lg:grid-cols-[1.05fr_0.95fr] pt-10">
          <div>
            <FadeIn animateOnMount>
              <div className="mb-12 inline-flex items-center gap-3 rounded-full border border-black/15 bg-[#F6F3ED]/80 px-5 py-2 font-body text-xs font-bold uppercase tracking-[0.25em] text-black/70">
                <span className="h-2 w-2 rounded-full bg-[#5C7B68]" />
                Disponível para projetos
              </div>
            </FadeIn>

            <h1 className="font-clash max-w-5xl text-[54px] font-medium leading-[0.98] tracking-[-0.025em] text-[#171717] md:text-[88px] lg:text-[92px]">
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
            </h1>

            <p className="font-body mt-10 max-w-xl text-lg leading-relaxed text-black/60">
              Crio identidades, produtos digitais e experiências que conectam
              pessoas, negócios e tecnologia.
            </p>

            <div className="mt-14 flex items-center gap-12">
              <FadeIn animateOnMount delay={0.28}>
                <MagneticButton className="inline-flex">
                  <a
                    href="#projetos"
                    data-cursor="Ver"
                    className="group inline-flex items-center gap-4 rounded-full bg-[#264D3E] px-8 py-4 font-body text-sm font-bold uppercase tracking-wide text-white"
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
            className="relative z-10 justify-self-center lg:justify-self-end"
          >
            <OrbitLogo />
          </FadeIn>
        </div>

        {/* Seção Inferior: Clientes (Agora perfeitamente alinhada dentro do max-w) */}
        <div className="mt-20 flex items-end justify-between pb-10 w-full">
          <div>
            <p className="font-body mb-6 text-xs font-bold uppercase tracking-[0.22em] text-black/65">
              Alguns clientes
            </p>

            <div className="flex flex-wrap items-center gap-x-12 gap-y-4">
              {clients.map((client) => (
                <span
                  key={client}
                  className="font-body text-sm font-bold uppercase tracking-[0.06em] text-black/55"
                >
                  {client}
                </span>
              ))}
            </div>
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
