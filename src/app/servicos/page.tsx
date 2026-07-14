import Link from "next/link";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import {
  ArrowLeft,
  ArrowUpRight,
  Brush,
  Code2,
  Compass,
  Layers,
} from "lucide-react";

const services = [
  {
    title: "Branding & Identidade",
    description:
      "Criação de marcas estratégicas, memoráveis e alinhadas ao propósito do negócio.",
    details:
      "Desenvolvimento de conceito, direção visual, paleta de cores, tipografia, aplicações e sistema de identidade para marcas que precisam se posicionar com clareza.",
    icon: Brush,
  },
  {
    title: "Web Design & Sites",
    description:
      "Sites institucionais, landing pages e plataformas com foco em experiência, presença digital e conversão.",
    details:
      "Criação de sites com estrutura visual forte, navegação clara, responsividade e foco em apresentar produtos, serviços e marcas de forma profissional.",
    icon: Layers,
  },
  {
    title: "UI/UX & Aplicativos",
    description:
      "Interfaces objetivas, acessíveis e centradas no usuário para produtos digitais e aplicativos.",
    details:
      "Construção de fluxos, wireframes, protótipos e interfaces pensadas para usabilidade, clareza, estética e experiência do usuário em produtos digitais.",
    icon: Compass,
  },
  {
    title: "Desenvolvimento de Sistemas & Front-end",
    description:
      "Construção de interfaces e sistemas digitais, integração com APIs e desenvolvimento de experiências conectadas à lógica do produto.",
    details:
      "Desenvolvimento de páginas, interfaces e sistemas digitais usando tecnologias modernas, unindo design visual, integrações, lógica de produto e boas práticas de front-end.",
    icon: Code2,
  },
];

export default function ServicesPage() {
  return (
    <>
      <Header />

      <main className="bg-[#F6F3ED] text-[#171717]">
        <section className="relative overflow-hidden px-5 pb-20 pt-32 sm:px-6 md:px-8 md:pb-28 md:pt-40">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.045)_1px,transparent_1px)] bg-[size:120px_120px]" />

          <div className="relative mx-auto max-w-[1500px]">
            <Link
              href="/#servicos"
              className="mb-12 inline-flex items-center gap-3 font-body text-xs font-bold uppercase tracking-[0.18em] text-black/45 md:mb-16"
            >
              <ArrowLeft size={16} />
              Voltar para home
            </Link>

            <p className="font-body mb-8 text-xs font-bold uppercase tracking-[0.35em] text-[#264D3E]">
              Serviços
            </p>

            <h1 className="font-clash max-w-6xl text-[38px] font-medium leading-[1] tracking-[-0.04em] min-[390px]:text-[42px] sm:text-5xl md:text-8xl md:leading-[0.92] md:tracking-[-0.05em]">
              Soluções para criar marcas, sites, aplicativos e sistemas digitais.
            </h1>

            <p className="font-body mt-8 max-w-2xl text-base leading-relaxed text-black/55 md:mt-10 md:text-lg">
              Atuo entre estratégia, identidade visual, UI/UX e desenvolvimento
              front-end para transformar ideias em sites, aplicativos e sistemas
              digitais funcionais e memoráveis.
            </p>
          </div>
        </section>

        <section className="px-5 py-20 sm:px-6 md:px-8 md:py-28">
          <div className="mx-auto grid max-w-[1500px] gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.title}
                  className="group grid gap-6 rounded-[28px] border border-black/10 bg-white/40 p-5 transition duration-300 hover:bg-[#264D3E] hover:text-white sm:p-8 md:rounded-[36px] lg:grid-cols-[100px_0.8fr_1.1fr] lg:gap-10"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-black/10 group-hover:border-white/20">
                    <Icon size={24} strokeWidth={1.6} />
                  </div>

                  <div>
                    <p className="font-body mb-5 text-xs font-bold uppercase tracking-[0.22em] text-[#264D3E] group-hover:text-white/45">
                      0{index + 1}
                    </p>

                    <h2 className="font-clash text-3xl font-medium tracking-[-0.04em] md:text-5xl">
                      {service.title}
                    </h2>

                    <p className="font-body mt-5 max-w-xl text-base leading-relaxed text-black/55 group-hover:text-white/65">
                      {service.description}
                    </p>
                  </div>

                  <p className="font-body max-w-2xl text-base leading-relaxed text-black/55 group-hover:text-white/65">
                    {service.details}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="px-5 pb-24 sm:px-6 md:px-8 md:pb-32">
          <div className="mx-auto max-w-[1500px] rounded-[28px] bg-[#050B09] p-6 text-white sm:p-12 md:rounded-[48px] lg:p-20">
            <p className="font-body mb-6 text-xs font-bold uppercase tracking-[0.3em] text-white/35">
              Vamos conversar
            </p>

            <h2 className="font-clash max-w-4xl text-4xl font-medium leading-[1] tracking-[-0.04em] sm:text-5xl md:text-7xl">
              Tem uma ideia que precisa ganhar forma?
            </h2>

            <a
              href="mailto:maria.espigiorin@gmail.com"
              className="mt-12 inline-flex items-center gap-4 font-body text-xs font-bold uppercase tracking-[0.18em] text-white/70"
            >
              Entrar em contato
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20">
                <ArrowUpRight size={16} />
              </span>
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
