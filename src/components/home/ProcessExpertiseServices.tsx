import OrbitLogoMini from "./OrbitLogoMini";
import Link from "next/link";
import {
  ArrowUpRight,
  Brush,
  Code2,
  Compass,
  Layers,
  PenTool,
  Search,
  Sparkles,
  Target,
  Wrench,
} from "lucide-react";
import FadeIn from "../animations/FadeIn";
import Reveal from "../animations/Reveal";

const process = [
  {
    number: "01",
    title: "Pesquisa",
    text: "Entendo o contexto, o público e os objetivos.",
    icon: Search,
  },
  {
    number: "02",
    title: "Estratégia",
    text: "Defino caminhos, estrutura e soluções.",
    icon: Target,
  },
  {
    number: "03",
    title: "Design",
    text: "Crio conceitos visuais e experiências significativas.",
    icon: PenTool,
  },
  {
    number: "04",
    title: "Desenvolvimento",
    text: "Transformo ideias em produto funcional.",
    icon: Code2,
  },
  {
    number: "05",
    title: "Entrega",
    text: "Testo, otimizo e entrego com qualidade.",
    icon: Sparkles,
  },
];

const expertise = [
  "Branding",
  "Web Design",
  "UI/UX",
  "Front-end",
  "Prototipação",
  "Direção de Arte",
  "Aplicativos",
  "Sistemas Digitais",
];

const services = [
  {
    title: "Branding & Identidade",
    text: "Criação de marcas estratégicas, memoráveis e alinhadas ao propósito do negócio.",
    icon: Brush,
  },
  {
    title: "Web Design & Sites",
    text: "Sites institucionais, landing pages e plataformas com foco em experiência, presença digital e conversão.",
    icon: Layers,
  },
  {
    title: "UI/UX & Aplicativos",
    text: "Interfaces objetivas, acessíveis e centradas no usuário para produtos digitais e aplicativos.",
    icon: Compass,
  },
  {
    title: "Desenvolvimento de Sistemas & Front-end",
    text: "Implementação de sites, interfaces e sistemas digitais com código limpo, APIs, lógica de produto e responsividade.",
    icon: Wrench,
  },
];

export default function ProcessExpertiseServices() {
  return (
    <>
      <section
        id="processo"
        data-theme="light"
        className="bg-[#F6F3ED] px-5 py-20 text-[#171717] sm:px-6 md:px-8 md:py-28"
      >
        <div className="mx-auto max-w-[1500px]">
          <FadeIn className="mb-14 grid gap-8 md:mb-20 md:gap-12 lg:grid-cols-[0.9fr_0.8fr]">
            <div>
              <p className="font-body mb-6 text-xs font-bold uppercase tracking-[0.3em] text-black/45">
                Como trabalho
              </p>

              <h2 className="font-clash text-4xl font-medium leading-[1] tracking-[-0.03em] sm:text-5xl md:text-6xl">
                <Reveal>Estratégia. Design.</Reveal>
                <Reveal delay={0.08}>
                  Tecnologia.{" "}
                  <span className="italic text-[#264D3E]">Resultado.</span>
                </Reveal>
              </h2>
            </div>

            <p className="font-body max-w-lg text-base leading-relaxed text-black/55 lg:justify-self-end">
              Meu processo é colaborativo, transparente e focado em resultado
              real. Do diagnóstico à entrega, cada etapa é pensada para gerar
              impacto.
            </p>
          </FadeIn>

          <div className="relative md:hidden">
            <div className="absolute bottom-8 left-8 top-8 w-px bg-black/10" />

            <div className="grid gap-8">
              {process.map((item, index) => {
                const Icon = item.icon;

                return (
                  <FadeIn
                    key={item.number}
                    delay={index * 0.08}
                    className="relative grid grid-cols-[64px_1fr] gap-5"
                  >
                    <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-black/20 bg-[#F6F3ED]">
                      <Icon size={22} strokeWidth={1.6} />
                    </div>

                    <div className="pt-1">
                      <p className="font-body text-xs text-black/45">
                        {item.number}
                      </p>

                      <h3 className="font-body mt-2 text-sm font-bold uppercase tracking-[0.08em]">
                        {item.title}
                      </h3>

                      <p className="font-body mt-3 max-w-[240px] text-sm leading-relaxed text-black/50">
                        {item.text}
                      </p>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          </div>

          <div className="relative hidden gap-10 md:grid md:grid-cols-5">
            <div className="absolute left-0 right-0 top-8 hidden h-px bg-black/15 md:block" />

            {process.map((item, index) => {
              const Icon = item.icon;

              return (
                <FadeIn
                  key={item.number}
                  delay={index * 0.08}
                  className="relative"
                >
                  <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-full border border-black/20 bg-[#F6F3ED]">
                    <Icon size={22} strokeWidth={1.6} />
                  </div>

                  <p className="font-body text-xs text-black/45">
                    {item.number}
                  </p>

                  <h3 className="font-body mt-3 text-sm font-bold uppercase tracking-[0.08em]">
                    {item.title}
                  </h3>

                  <p className="font-body mt-3 max-w-[220px] text-sm leading-relaxed text-black/50">
                    {item.text}
                  </p>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      <section
        data-theme="dark"
        className="relative overflow-hidden bg-[#030807] px-5 py-20 text-white sm:px-6 md:px-8 md:py-28"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(38,77,62,0.16),transparent_38%)] md:bg-[radial-gradient(circle_at_70%_50%,rgba(38,77,62,0.22),transparent_38%)]" />

        <div className="relative mx-auto grid max-w-[1500px] items-center gap-12 lg:gap-16 xl:grid-cols-[0.8fr_1.2fr]">
          <FadeIn>
            <p className="font-body mb-8 text-xs font-bold uppercase tracking-[0.3em] text-white/35">
              Expertise
            </p>

            <h2 className="font-clash max-w-xl text-4xl font-medium leading-[1] tracking-[-0.03em] sm:text-5xl md:text-6xl">
              <Reveal>Design que conecta,</Reveal>
              <Reveal delay={0.08}>
                código que{" "}
                <span className="italic text-white/65">constrói.</span>
              </Reveal>
            </h2>

            <p className="font-body mt-8 max-w-md text-base leading-relaxed text-white/50">
              Uno design, produto e desenvolvimento para criar marcas, sites,
              aplicativos e sistemas digitais completos — da interface à lógica
              do produto, APIs e banco de dados.
            </p>

            <div className="mt-10 flex max-w-md flex-wrap gap-3">
              {expertise.map((item, index) => (
                <FadeIn key={item} delay={index * 0.05} className="inline-flex">
                  <span className="inline-flex min-w-[118px] items-center justify-center rounded-lg border border-white/15 bg-white/[0.025] px-5 py-3 font-body text-sm text-white/75 transition-colors duration-300 hover:border-white/30 hover:bg-white/[0.06] hover:text-white">
                    {item}
                  </span>
                </FadeIn>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <OrbitLogoMini />
          </FadeIn>
        </div>
      </section>

      <section
        id="servicos"
        data-theme="dark"
        className="bg-[#06241C] px-5 py-20 text-white sm:px-6 md:px-8 md:py-28"
      >
        <div className="mx-auto max-w-[1500px]">
          <p className="font-body mb-8 text-xs font-bold uppercase tracking-[0.3em] text-white/35">
            Serviços
          </p>

          <h2 className="font-clash max-w-3xl text-4xl font-medium leading-[1] tracking-[-0.03em] sm:text-5xl md:text-6xl">
            <Reveal>Do conceito ao código.</Reveal>
            <Reveal delay={0.08}>
              <span className="italic text-white/65">Soluções completas.</span>
            </Reveal>
          </h2>

          <div className="mt-12 overflow-hidden rounded-[24px] border border-white/15 md:mt-16 md:rounded-[28px]">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <FadeIn
                  key={service.title}
                  delay={index * 0.08}
                  className="grid gap-5 border-b border-white/10 p-5 last:border-b-0 sm:p-8 md:grid-cols-[80px_1fr]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/15">
                    <Icon size={22} strokeWidth={1.5} />
                  </div>

                  <div>
                    <h3 className="font-body text-lg font-bold">
                      {service.title}
                    </h3>

                    <p className="font-body mt-2 max-w-xl text-sm leading-relaxed text-white/55">
                      {service.text}
                    </p>
                  </div>
                </FadeIn>
              );
            })}
          </div>

          <Link
            href="/servicos"
            data-cursor="Abrir"
            className="mt-12 inline-flex items-center gap-4 font-body text-xs font-bold uppercase tracking-[0.18em] text-white/70"
          >
            Ver todos os serviços
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15">
              <ArrowUpRight size={16} />
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
