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

export default function PortfolioPage() {
  return (
    <>
      <Header />

      <main data-theme="light" className="bg-[#F6F3ED] text-[#171717]">
        <section data-theme="light" className="px-8 pb-28 pt-40">
          <div className="mx-auto max-w-[1500px]">
            <Link
              href="/#projetos"
              data-cursor="Voltar"
              className="mb-16 inline-flex items-center gap-3 font-body text-xs font-bold uppercase tracking-[0.18em] text-black/45"
            >
              <ArrowLeft size={16} />
              Voltar para projetos
            </Link>

            <p className="font-body mb-8 text-xs font-bold uppercase tracking-[0.35em] text-[#264D3E]">
              Case Study
            </p>

            <h1 className="font-clash max-w-5xl text-6xl font-medium leading-[0.92] tracking-[-0.05em] md:text-8xl">
              <Reveal>Portfolio</Reveal>
              <Reveal delay={0.08}>Identidade,</Reveal>
              <Reveal delay={0.16}>UI e front-end.</Reveal>
            </h1>

            <div className="mt-12 grid gap-8 lg:grid-cols-[0.8fr_1fr]">
              <FadeIn>
                <p className="font-body max-w-xl text-lg leading-relaxed text-black/60">
                  Reestruturação do portfólio pessoal para reposicionar a marca de
                  desenvolvedora full stack para designer de branding, UI/UX e
                  experiências digitais.
                </p>
              </FadeIn>

              <div className="grid grid-cols-2 gap-6 font-body text-sm">
                <div>
                  <p className="text-black/35">Tipo</p>
                  <p className="mt-2">UI Design</p>
                </div>
                <div>
                  <p className="text-black/35">Entregas</p>
                  <p className="mt-2">Identidade, website, front-end</p>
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
              className="mt-20 h-[760px] overflow-hidden rounded-[40px] bg-white/50"
            >
              <Image
                src={project.cover}
                alt="Portfolio"
                width={1600}
                height={1000}
                className="h-full w-full object-cover"
                priority
              />
            </FadeIn>
          </div>
        </section>

        <section data-theme="light" className="px-8 py-28">
          <div className="mx-auto grid max-w-[1500px] gap-16 lg:grid-cols-[0.7fr_1fr]">
            <FadeIn>
              <p className="font-body mb-6 text-xs font-bold uppercase tracking-[0.3em] text-[#264D3E]">
                Contexto
              </p>
              <h2 className="font-clash text-5xl font-medium leading-[1] tracking-[-0.04em]">
                <Reveal>Um portfólio com mais direção, personalidade e estratégia.</Reveal>
              </h2>
            </FadeIn>

            <FadeIn className="space-y-8 font-body text-lg leading-relaxed text-black/60">
              <p>
                O projeto nasceu da necessidade de mudar a percepção do
                portfólio: de uma apresentação focada em programação para uma
                experiência visual voltada a design, branding e produto digital.
              </p>
              <p>
                A solução combina identidade própria, tipografia marcante,
                estrutura editorial, estudos de caso e front-end com
                microinterações.
              </p>
            </FadeIn>
          </div>
        </section>

        <section data-theme="dark" className="bg-[#050B09] px-8 py-28 text-white">
          <div className="mx-auto max-w-[1500px]">
            <p className="font-body mb-6 text-xs font-bold uppercase tracking-[0.3em] text-white/35">
              Sistema visual
            </p>

            <h2 className="font-clash max-w-4xl text-5xl font-medium leading-[1] tracking-[-0.04em] md:text-7xl">
              <Reveal>Uma identidade pessoal pensada para comunicar design e tecnologia.</Reveal>
            </h2>

            <div className="mt-16 grid gap-6 md:grid-cols-3">
              {["Branding", "UI Design", "Front-end"].map((item, index) => (
                <FadeIn
                  key={item}
                  delay={index * 0.08}
                  className="rounded-[32px] border border-white/10 bg-white/[0.03] p-8"
                >
                  <p className="font-body text-xs font-bold uppercase tracking-[0.2em] text-white/35">
                    0{index + 1}
                  </p>
                  <h3 className="font-clash mt-8 text-3xl font-medium">
                    {item}
                  </h3>
                  <p className="font-body mt-4 leading-relaxed text-white/55">
                    Decisões visuais e técnicas pensadas para criar uma
                    experiência de navegação autoral.
                  </p>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        <section data-theme="light" className="px-8 py-28">
          <div className="mx-auto grid max-w-[1500px] gap-6 md:grid-cols-2">
            <FadeIn className="h-[620px] overflow-hidden rounded-[36px] bg-white/50">
              <Image
                src={project.gallery[0]}
                alt="Portfolio home"
                width={900}
                height={1000}
                className="h-full w-full object-cover"
              />
            </FadeIn>

            <FadeIn delay={0.08} className="h-[620px] overflow-hidden rounded-[36px] bg-white/50">
              <Image
                src={project.gallery[1]}
                alt="Portfolio case study"
                width={900}
                height={1000}
                className="h-full w-full object-cover"
              />
            </FadeIn>
          </div>
        </section>

        <section data-theme="light" className="px-8 pb-32">
          <div className="mx-auto max-w-[1500px] rounded-[48px] bg-[#264D3E] p-12 text-white lg:p-20">
            <p className="font-body mb-6 text-xs font-bold uppercase tracking-[0.3em] text-white/45">
              Resultado
            </p>

            <h2 className="font-clash max-w-5xl text-5xl font-medium leading-[1] tracking-[-0.04em] md:text-7xl">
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
