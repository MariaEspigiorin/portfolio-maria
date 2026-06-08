import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import FadeIn from "../../components/animations/FadeIn";
import MagneticButton from "../../components/animations/MagneticButton";
import Reveal from "../../components/animations/Reveal";

const trajectory = [
  {
    label: "Caminho Acadêmico",
    title: "Ciência da Computação",
    text: "Bacharelado em andamento, ampliando minha base em desenvolvimento de software, arquitetura de sistemas, pensamento computacional e construção de produtos digitais.",
  },
  {
    label: "Formação Técnica",
    title: "Programação de Jogos Digitais",
    text: "Formação técnica focada em lógica de programação, C#, Unity, design de interação e experiências digitais, fortalecendo minha visão criativa e técnica.",
  },
  {
    label: "Experiência Profissional",
    title: "Estágio em TI",
    text: "Atuação com suporte técnico, infraestrutura, manutenção de sistemas e resolução de problemas em ambiente institucional, desenvolvendo organização e pensamento analítico.",
  },
  {
    label: "Projeto de Conclusão",
    title: "Martial Spirit",
    text: "Projeto que une design, desenvolvimento de jogos, identidade visual e experiência digital em um ecossistema completo, incluindo jogo, documentação e website.",
  },
];

export default function JornadaPage() {
  return (
    <>
      <Header />

      <main data-theme="light" className="bg-[#F5F2EC] text-[#111111]">
        <section
          data-theme="light"
          className="mx-auto max-w-[1500px] px-8 pt-40 pb-28"
        >
          <p className="font-body mb-8 text-xs font-bold uppercase tracking-[0.35em] text-[#264D3E]">
            Minha Jornada
          </p>

          <div className="grid gap-16 lg:grid-cols-[1.4fr_0.8fr]">
            <div>
              <h1 className="font-clash text-6xl font-medium leading-[0.92] tracking-[-0.05em] md:text-8xl">
                <Reveal>Construindo um</Reveal>
                <Reveal delay={0.08}>caminho entre</Reveal>
                <Reveal delay={0.16}>design,</Reveal>
                <Reveal delay={0.24}>desenvolvimento</Reveal>
                <Reveal delay={0.32}>e tecnologia.</Reveal>
              </h1>
            </div>

            <div>
              <FadeIn>
                <p className="font-body text-xl leading-relaxed text-black/60">
                  Sou Maria Espigiorin, estudante de Ciência da Computação com
                  formação técnica em Programação de Jogos Digitais.
                </p>
              </FadeIn>

              <FadeIn delay={0.08}>
                <p className="font-body mt-8 text-lg leading-relaxed text-black/50">
                  Atualmente foco em Full Stack, UI/UX Design e experiências
                  front-end com forte direção visual.
                </p>
              </FadeIn>

              <FadeIn delay={0.16}>
                <p className="font-body mt-8 text-lg leading-relaxed text-black/50">
                  Meu trabalho é guiado pela ideia de que produtos digitais devem
                  ser intencionais — visualmente, tecnicamente e estruturalmente.
                </p>
              </FadeIn>
            </div>
          </div>
        </section>

        <section
          data-theme="light"
          className="mx-auto max-w-[1500px] px-8 py-32"
        >
          <div className="mb-24 max-w-[1050px]">
            <p className="font-body mb-8 text-xs font-bold uppercase tracking-[0.35em] text-[#264D3E]">
              Trajetória
            </p>

            <h2 className="font-clash text-6xl font-medium leading-[0.92] tracking-[-0.045em] md:text-8xl">
              <Reveal>Formação acadêmica,</Reveal>
              <Reveal delay={0.08}>prática profissional e</Reveal>
              <Reveal delay={0.16}>exploração criativa.</Reveal>
            </h2>

            <FadeIn>
              <p className="font-body mt-10 max-w-2xl text-lg leading-relaxed text-black/55">
                Esses momentos moldam a forma como penso, projeto e construo
                experiências digitais.
              </p>
            </FadeIn>
          </div>

          <div className="grid gap-6">
            {trajectory.map((item, index) => (
              <FadeIn key={item.title} delay={index * 0.08}>
                <article className="group grid gap-10 rounded-[36px] border border-black/10 bg-white/40 p-8 transition-all duration-500 hover:-translate-y-1 hover:bg-[#264D3E] hover:text-white lg:grid-cols-[120px_1fr_180px]">
                  <span className="font-body text-sm text-black/35 group-hover:text-white/40">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div>
                    <p className="font-body mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[#264D3E] group-hover:text-white/50">
                      {item.label}
                    </p>

                    <h3 className="font-clash text-4xl font-medium tracking-[-0.04em] md:text-5xl">
                      {item.title}
                    </h3>

                    <p className="font-body mt-6 max-w-3xl text-base leading-relaxed text-black/55 group-hover:text-white/70">
                      {item.text}
                    </p>
                  </div>

                  <div className="font-body text-sm font-bold uppercase tracking-[0.18em] text-black/35 group-hover:text-white/45">
                    {index === 0 && "Atual"}
                    {index === 1 && "Técnico"}
                    {index === 2 && "Experiência"}
                    {index === 3 && "Projeto"}
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </section>

        <section
          data-theme="light"
          className="mx-auto max-w-[1500px] px-8 py-32"
        >
          <div className="grid gap-16 lg:grid-cols-2">
            <div>
              <p className="font-body mb-8 text-xs font-bold uppercase tracking-[0.35em] text-[#264D3E]">
                Filosofia
              </p>

              <h2 className="font-clash text-5xl font-medium leading-[1] tracking-[-0.04em] md:text-7xl">
                <Reveal>Design não é apenas aparência.</Reveal>
              </h2>
            </div>

            <div>
              <FadeIn>
                <p className="font-body text-xl leading-relaxed text-black/60">
                  Tenho interesse especial em projetos que conectam identidade,
                  usabilidade e interação.
                </p>
              </FadeIn>

              <FadeIn delay={0.08}>
                <p className="font-body mt-8 text-lg leading-relaxed text-black/50">
                  Procuro construir experiências que funcionem bem visualmente,
                  tecnicamente e estrategicamente.
                </p>
              </FadeIn>

              <FadeIn delay={0.16}>
                <p className="font-body mt-8 text-lg leading-relaxed text-black/50">
                  Meu objetivo é criar produtos digitais memoráveis, capazes de
                  gerar impacto real para pessoas e negócios.
                </p>
              </FadeIn>
            </div>
          </div>
        </section>

        <section
          data-theme="light"
          className="mx-auto max-w-[1500px] px-8 pb-40"
        >
          <div
            data-theme="dark"
            className="rounded-[48px] bg-[#050B09] p-12 text-white lg:p-20"
          >
            <p className="font-body mb-6 text-xs font-bold uppercase tracking-[0.3em] text-white/35">
              Próximo Passo
            </p>

            <h2 className="font-clash max-w-4xl text-5xl font-medium leading-[1] tracking-[-0.04em] md:text-7xl">
              <Reveal>
                Continuar criando projetos que unem estratégia, estética e código.
              </Reveal>
            </h2>

            <MagneticButton className="inline-flex">
              <Link
                href="/#projetos"
                data-cursor="Ver"
                className="mt-12 inline-flex items-center gap-4"
              >
                <span className="font-body text-xs font-bold uppercase tracking-[0.18em] text-white/70">
                  Ver Projetos
                </span>

                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15">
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
