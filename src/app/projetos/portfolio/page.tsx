import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "../../../components/layout/Header";
import Footer from "../../../components/layout/Footer";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import FadeIn from "../../../components/animations/FadeIn";
import MagneticButton from "../../../components/animations/MagneticButton";
import Reveal from "../../../components/animations/Reveal";
import { projects } from "../../../data/projects";

const project = projects.find((item) => item.slug === "portfolio")!;

export const metadata: Metadata = {
  title: "Portfólio — Design e front-end | Maria Espigiorin",
  description: "Projeto do portfólio de Maria Espigiorin, com foco em design de interfaces, branding e desenvolvimento front-end.",
};

const positioningPillars = [
  {
    title: "Estratégia",
    text: "Reposicionamento da narrativa para comunicar atuação entre design, produto digital e tecnologia.",
  },
  {
    title: "Identidade",
    text: "Sistema visual pessoal com tipografia, cor, composição e direção de arte alinhadas ao novo momento profissional.",
  },
  {
    title: "Arquitetura",
    text: "Hierarquia de informação, navegação e arquitetura de conteúdo para organizar apresentação, serviços e estudos de caso.",
  },
  {
    title: "UI/UX",
    text: "Interfaces responsivas pensadas para leitura, clareza, ritmo visual e experiência mobile consistente.",
  },
  {
    title: "Front-end",
    text: "Desenvolvimento front-end do portfólio com componentes, performance e estrutura preparada para páginas de case.",
  },
  {
    title: "Motion",
    text: "Microinterações e motion design aplicados à navegação, revelação de conteúdo e sensação editorial da interface.",
  },
];

export default function PortfolioPage() {
  return (
    <>
      <Header />

      <main data-theme="light" className="bg-[#F6F3ED] text-[#171717]">
        <section data-theme="light" className="px-5 pb-20 pt-32 sm:px-6 md:px-8 md:pb-28 md:pt-40">
          <div className="mx-auto max-w-[1500px]">
            <Link
              href="/#projetos"
              data-cursor="Voltar"
              className="mb-12 inline-flex items-center gap-3 font-body text-xs font-bold uppercase tracking-[0.18em] text-black/45 md:mb-16"
            >
              <ArrowLeft size={16} />
              Voltar para projetos
            </Link>

            <p className="font-body mb-8 text-xs font-bold uppercase tracking-[0.35em] text-[#264D3E]">
              Case Study
            </p>

            <h1 className="font-clash max-w-5xl text-[38px] font-medium leading-[1] tracking-[-0.04em] min-[390px]:text-[42px] sm:text-5xl md:text-8xl md:leading-[0.92] md:tracking-[-0.05em]">
              <Reveal>Portfolio</Reveal>
              <Reveal delay={0.08}>Identidade,</Reveal>
              <Reveal delay={0.16}>UI e front-end.</Reveal>
            </h1>

            <div className="mt-10 grid gap-8 lg:mt-12 lg:grid-cols-[0.8fr_1fr]">
              <FadeIn>
                <p className="font-body max-w-xl text-base leading-relaxed text-black/60 md:text-lg">
                  Reestruturação do portfólio pessoal para reposicionar a marca
                  entre design, produto digital e tecnologia, indo além de uma
                  apresentação focada apenas em programação.
                </p>
              </FadeIn>

              <div className="grid grid-cols-1 gap-6 font-body text-sm min-[430px]:grid-cols-2">
                <div>
                  <p className="text-black/35">Tipo</p>
                  <p className="mt-2">UI/UX & Front-end</p>
                </div>
                <div>
                  <p className="text-black/35">Entregas</p>
                  <p className="mt-2">Posicionamento, identidade, UI, front-end</p>
                </div>
                <div>
                  <p className="text-black/35">Área</p>
                  <p className="mt-2">Portfólio & Marca pessoal</p>
                </div>
                <div>
                  <p className="text-black/35">Ano</p>
                  <p className="mt-2">2026</p>
                </div>
              </div>
            </div>

            <FadeIn
              data-cursor="Projeto"
              className="mt-12 h-[340px] overflow-hidden rounded-[28px] bg-white/50 sm:h-[480px] md:mt-20 md:h-[760px] md:rounded-[40px]"
            >
              <Image
                src={project.cover}
                alt="Portfolio"
                width={1600}
                height={1000}
                sizes="(max-width: 768px) 100vw, 1500px"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </FadeIn>
          </div>
        </section>

        <section data-theme="light" className="px-5 py-20 sm:px-6 md:px-8 md:py-28">
          <div className="mx-auto grid max-w-[1500px] gap-16 lg:grid-cols-[0.7fr_1fr]">
            <FadeIn>
              <p className="font-body mb-6 text-xs font-bold uppercase tracking-[0.3em] text-[#264D3E]">
                Contexto
              </p>
              <h2 className="font-clash text-4xl font-medium leading-[1] tracking-[-0.04em] sm:text-5xl">
                <Reveal>Um portfólio com mais direção, personalidade e estratégia.</Reveal>
              </h2>
            </FadeIn>

            <FadeIn className="space-y-6 font-body text-base leading-relaxed text-black/60 md:space-y-8 md:text-lg">
              <p>
                O projeto nasceu da necessidade de mudar a percepção do
                portfólio: de uma apresentação excessivamente focada em
                programação/full stack para uma experiência capaz de comunicar a
                atuação entre design, produto digital e tecnologia.
              </p>
              <p>
                A solução reconstruiu posicionamento, identidade visual,
                hierarquia de informação, navegação, apresentação dos projetos,
                páginas de case, experiência mobile, interações e motion.
              </p>
            </FadeIn>
          </div>
        </section>

        <section data-theme="dark" className="bg-[#050B09] px-5 py-20 text-white sm:px-6 md:px-8 md:py-28">
          <div className="mx-auto max-w-[1500px]">
            <p className="font-body mb-6 text-xs font-bold uppercase tracking-[0.3em] text-white/35">
              Do posicionamento à interface
            </p>

            <h2 className="font-clash max-w-4xl text-4xl font-medium leading-[1] tracking-[-0.04em] sm:text-5xl md:text-7xl">
              <Reveal>Uma experiência pessoal pensada como sistema de marca, conteúdo e interface.</Reveal>
            </h2>

            <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2 xl:grid-cols-3">
              {positioningPillars.map((item, index) => (
                <FadeIn
                  key={item.title}
                  delay={index * 0.06}
                  className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5 sm:p-8 md:rounded-[32px]"
                >
                  <p className="font-body text-xs font-bold uppercase tracking-[0.2em] text-white/35">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="font-clash mt-8 text-3xl font-medium">
                    {item.title}
                  </h3>
                  <p className="font-body mt-4 leading-relaxed text-white/55">
                    {item.text}
                  </p>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        <section data-theme="light" className="px-5 py-20 sm:px-6 md:px-8 md:py-28">
          <div className="mx-auto grid max-w-[1500px] gap-6 md:grid-cols-2">
            <FadeIn className="h-[320px] overflow-hidden rounded-[28px] bg-white/50 sm:h-[460px] md:h-[620px] md:rounded-[36px]">
              <Image
                src={project.gallery[0]}
                alt="Portfolio home"
                width={900}
                height={1000}
                sizes="(max-width: 768px) 100vw, 50vw"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </FadeIn>

            <FadeIn delay={0.08} className="h-[320px] overflow-hidden rounded-[28px] bg-white/50 sm:h-[460px] md:h-[620px] md:rounded-[36px]">
              <Image
                src={project.gallery[1]}
                alt="Portfolio case study"
                width={900}
                height={1000}
                sizes="(max-width: 768px) 100vw, 50vw"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </FadeIn>
          </div>
        </section>

        <section data-theme="light" className="px-5 pb-24 sm:px-6 md:px-8 md:pb-32">
          <div className="mx-auto max-w-[1500px] rounded-[28px] bg-[#264D3E] p-6 text-white sm:p-12 md:rounded-[48px] lg:p-20">
            <p className="font-body mb-6 text-xs font-bold uppercase tracking-[0.3em] text-white/45">
              Resultado
            </p>

            <h2 className="font-clash max-w-5xl text-4xl font-medium leading-[1] tracking-[-0.04em] sm:text-5xl md:text-7xl">
              <Reveal>
                Um portfólio mais maduro, autoral e alinhado ao novo
                posicionamento profissional.
              </Reveal>
            </h2>

            <MagneticButton className="inline-flex">
              <Link
                href="/#projetos"
                data-cursor="Ver case"
                className="mt-12 inline-flex items-center gap-4 font-body text-xs font-bold uppercase tracking-[0.18em] text-white/75"
              >
                Ver outros projetos
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20">
                  <ArrowUpRight size={16} />
                </span>
              </Link>
            </MagneticButton>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
