import Image from "next/image";
import Link from "next/link";
import Header from "../../../components/layout/Header";
import Footer from "../../../components/layout/Footer";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import FadeIn from "../../../components/animations/FadeIn";
import MagneticButton from "../../../components/animations/MagneticButton";
import Reveal from "../../../components/animations/Reveal";
import { projects } from "../../../data/projects";

const project = projects.find((item) => item.slug === "tropdan")!;

export default function TropdanPage() {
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
              <Reveal>Tropdan</Reveal>
              <Reveal delay={0.08}>Website, branding</Reveal>
              <Reveal delay={0.16}>e presença digital.</Reveal>
            </h1>

            <div className="mt-12 grid gap-8 lg:grid-cols-[0.8fr_1fr]">
              <FadeIn>
                <p className="font-body max-w-xl text-lg leading-relaxed text-black/60">
                  Projeto de presença digital para uma marca de alimentos
                  derivados da banana, unindo website, comunicação visual e
                  experiência de marca.
                </p>
              </FadeIn>

              <div className="grid grid-cols-2 gap-6 font-body text-sm">
                <div>
                  <p className="text-black/35">Tipo</p>
                  <p className="mt-2">Web Design</p>
                </div>
                <div>
                  <p className="text-black/35">Entregas</p>
                  <p className="mt-2">Website, direção visual, social media</p>
                </div>
                <div>
                  <p className="text-black/35">Área</p>
                  <p className="mt-2">Alimentos & E-commerce</p>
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
                alt="Tropdan"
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
                <Reveal>Uma marca regional com potencial digital.</Reveal>
              </h2>
            </FadeIn>

            <FadeIn className="space-y-8 font-body text-lg leading-relaxed text-black/60">
              <p>
                A Tropdan precisava comunicar seus produtos de forma mais clara,
                organizada e profissional, criando uma presença digital coerente
                com sua identidade.
              </p>
              <p>
                O projeto trabalhou a experiência visual do site, a organização
                dos produtos, a comunicação promocional e a construção de uma
                linguagem mais consistente para a marca.
              </p>
            </FadeIn>
          </div>
        </section>

        <section
          data-theme="dark"
          className="bg-[#050B09] px-8 py-28 text-white"
        >
          <div className="mx-auto max-w-[1500px]">
            <p className="font-body mb-6 text-xs font-bold uppercase tracking-[0.3em] text-white/35">
              Solução
            </p>
            <h2 className="font-clash max-w-4xl text-5xl font-medium leading-[1] tracking-[-0.04em] md:text-7xl">
              <Reveal>
                Um ecossistema digital mais claro, visual e comercial.
              </Reveal>
            </h2>

            <div className="mt-16 grid gap-6 md:grid-cols-3">
              {["Website", "E-commerce", "Social Media"].map((item, index) => (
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
                    Construção visual pensada para comunicar valor, produto e
                    confiança.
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
                alt="Tropdan mockup"
                width={900}
                height={1000}
                className="h-full w-full object-cover"
              />
            </FadeIn>

            <FadeIn
              delay={0.08}
              className="h-[620px] overflow-hidden rounded-[36px] bg-white/50"
            >
              <Image
                src={project.gallery[1]}
                alt="Tropdan social media"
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
                Uma marca mais preparada para vender, comunicar e crescer no
                digital.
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
