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

const project = projects.find((item) => item.slug === "farbenblind")!;

export const metadata: Metadata = {
  title: "Farbenblind — Branding e direção de arte | Maria Espigiorin",
  description: "Identidade visual e direção de arte para a cervejaria artesanal Farbenblind.",
};

export default function FarbenblindPage() {
  return (
    <>
      <Header />

      <main data-theme="dark" className="bg-[#050B09] text-white">
        <section data-theme="dark" className="px-5 pb-20 pt-32 sm:px-6 md:px-8 md:pb-28 md:pt-40">
          <div className="mx-auto max-w-[1500px]">
            <Link
              href="/#projetos"
              data-cursor="Voltar"
              className="mb-12 inline-flex items-center gap-3 font-body text-xs font-bold uppercase tracking-[0.18em] text-white/45 md:mb-16"
            >
              <ArrowLeft size={16} />
              Voltar para projetos
            </Link>

            <p className="font-body mb-8 text-xs font-bold uppercase tracking-[0.35em] text-[#5C7B68]">
              Case Study
            </p>

            <h1 className="font-clash max-w-5xl text-[38px] font-medium leading-[1] tracking-[-0.04em] min-[390px]:text-[42px] sm:text-5xl md:text-8xl md:leading-[0.92] md:tracking-[-0.05em]">
              <Reveal>Farbenblind</Reveal>
              <Reveal delay={0.08}>Branding para uma</Reveal>
              <Reveal delay={0.16}>cervejaria artesanal.</Reveal>
            </h1>

            <div className="mt-10 grid gap-8 lg:mt-12 lg:grid-cols-[0.8fr_1fr]">
              <FadeIn>
                <p className="font-body max-w-xl text-base leading-relaxed text-white/60 md:text-lg">
                  Identidade visual para uma cervejaria artesanal do Vale do
                  Ribeira, inspirada na tradição cervejeira europeia, na cultura
                  local e na experiência de consumo em eventos.
                </p>
              </FadeIn>

              <div className="grid grid-cols-1 gap-6 font-body text-sm min-[430px]:grid-cols-2">
                <div>
                  <p className="text-white/35">Tipo</p>
                  <p className="mt-2">Branding</p>
                </div>
                <div>
                  <p className="text-white/35">Entregas</p>
                  <p className="mt-2">Logo, identidade, direção de arte</p>
                </div>
                <div>
                  <p className="text-white/35">Área</p>
                  <p className="mt-2">Produto & Experiência</p>
                </div>
                <div>
                  <p className="text-white/35">Ano</p>
                  <p className="mt-2">2026</p>
                </div>
              </div>
            </div>

            <FadeIn
              data-cursor="Projeto"
              className="mt-12 h-[340px] overflow-hidden rounded-[28px] sm:h-[480px] md:mt-20 md:h-[760px] md:rounded-[40px]"
            >
              <Image
                src={project.cover}
                alt="Farbenblind"
                width={1600}
                height={1000}
                sizes="(max-width: 768px) 100vw, 1500px"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </FadeIn>
          </div>
        </section>

        <section data-theme="dark" className="px-5 py-20 sm:px-6 md:px-8 md:py-28">
          <div className="mx-auto grid max-w-[1500px] gap-16 lg:grid-cols-[0.7fr_1fr]">
            <FadeIn>
              <p className="font-body mb-6 text-xs font-bold uppercase tracking-[0.3em] text-[#5C7B68]">
                Contexto
              </p>

              <h2 className="font-clash text-4xl font-medium leading-[1] tracking-[-0.04em] sm:text-5xl">
                <Reveal>Uma marca com origem, presença e personalidade.</Reveal>
              </h2>
            </FadeIn>

            <FadeIn className="space-y-6 font-body text-base leading-relaxed text-white/60 md:space-y-8 md:text-lg">
              <p>
                O projeto parte da criação de uma identidade visual para uma
                cervejaria artesanal que precisava transmitir tradição,
                autenticidade e força regional.
              </p>

              <p>
                A proposta visual buscou unir elementos clássicos da cultura
                cervejeira com uma linguagem mais marcante e contemporânea,
                criando uma marca com presença em copos, eventos, redes sociais
                e aplicações comerciais.
              </p>
            </FadeIn>
          </div>
        </section>

        <section
          data-theme="light"
          className="bg-[#F6F3ED] px-5 py-20 text-[#171717] sm:px-6 md:px-8 md:py-28"
        >
          <div className="mx-auto max-w-[1500px]">
            <p className="font-body mb-6 text-xs font-bold uppercase tracking-[0.3em] text-[#264D3E]">
              Sistema visual
            </p>

            <h2 className="font-clash max-w-4xl text-4xl font-medium leading-[1] tracking-[-0.04em] sm:text-5xl md:text-7xl">
              <Reveal>
                Símbolos, tipografia e aplicações construindo reconhecimento.
              </Reveal>
            </h2>

            <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-3">
              <FadeIn className="rounded-[24px] border border-black/10 bg-white/40 p-5 sm:p-8 md:rounded-[32px]">
                <p className="font-body text-xs font-bold uppercase tracking-[0.2em] text-black/40">
                  01
                </p>
                <h3 className="font-clash mt-8 text-3xl font-medium">
                  Identidade
                </h3>
                <p className="font-body mt-4 leading-relaxed text-black/55">
                  Construção de uma marca forte, com leitura clara e estética
                  artesanal.
                </p>
              </FadeIn>

              <FadeIn
                delay={0.08}
                className="rounded-[24px] border border-black/10 bg-white/40 p-5 sm:p-8 md:rounded-[32px]"
              >
                <p className="font-body text-xs font-bold uppercase tracking-[0.2em] text-black/40">
                  02
                </p>
                <h3 className="font-clash mt-8 text-3xl font-medium">
                  Produto
                </h3>
                <p className="font-body mt-4 leading-relaxed text-black/55">
                  Aplicações pensadas para copos, rótulos, eventos, materiais
                  impressos e digitais.
                </p>
              </FadeIn>

              <FadeIn
                delay={0.16}
                className="rounded-[24px] border border-black/10 bg-white/40 p-5 sm:p-8 md:rounded-[32px]"
              >
                <p className="font-body text-xs font-bold uppercase tracking-[0.2em] text-black/40">
                  03
                </p>
                <h3 className="font-clash mt-8 text-3xl font-medium">
                  Experiência
                </h3>
                <p className="font-body mt-4 leading-relaxed text-black/55">
                  Direção visual conectada ao consumo, à memória e ao ambiente
                  da marca.
                </p>
              </FadeIn>
            </div>
          </div>
        </section>

        <section data-theme="dark" className="px-5 py-20 sm:px-6 md:px-8 md:py-28">
          <div className="mx-auto grid max-w-[1500px] gap-6 md:grid-cols-2">
            <FadeIn className="h-[320px] overflow-hidden rounded-[28px] sm:h-[460px] md:h-[620px] md:rounded-[36px]">
              <Image
                src={project.gallery[0]}
                alt="Aplicação Farbenblind"
                width={900}
                height={1000}
                sizes="(max-width: 768px) 100vw, 50vw"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </FadeIn>

            <FadeIn
              delay={0.08}
              className="h-[320px] overflow-hidden rounded-[28px] bg-white/5 sm:h-[460px] md:h-[620px] md:rounded-[36px]"
            >
              <Image
                src={project.gallery[1]}
                alt="Aplicação Farbenblind"
                width={900}
                height={1000}
                sizes="(max-width: 768px) 100vw, 50vw"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </FadeIn>
          </div>
        </section>

        <section data-theme="dark" className="px-5 pb-24 sm:px-6 md:px-8 md:pb-32">
          <div className="mx-auto rounded-[28px] bg-[#264D3E] p-6 sm:p-12 md:rounded-[48px] lg:p-20">
            <p className="font-body mb-6 text-xs font-bold uppercase tracking-[0.3em] text-white/45">
              Resultado
            </p>

            <h2 className="font-clash max-w-5xl text-4xl font-medium leading-[1] tracking-[-0.04em] sm:text-5xl md:text-7xl">
              <Reveal>
                Uma identidade artesanal, memorável e preparada para crescer.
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
