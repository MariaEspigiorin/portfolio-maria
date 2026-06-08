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
    title: "Web Design",
    description:
      "Sites institucionais, landing pages e plataformas com foco em experiência e conversão.",
    details:
      "Criação de interfaces para websites com estrutura visual forte, navegação clara, responsividade e foco em apresentar produtos, serviços e marcas de forma profissional.",
    icon: Layers,
  },
  {
    title: "UI/UX Design",
    description:
      "Interfaces objetivas, acessíveis e centradas no usuário para produtos digitais.",
    details:
      "Construção de fluxos, wireframes, protótipos e interfaces pensadas para usabilidade, clareza, estética e experiência do usuário.",
    icon: Compass,
  },
  {
    title: "Desenvolvimento Front-end",
    description:
      "Implementação de interfaces com código limpo, performance e responsividade.",
    details:
      "Desenvolvimento de páginas e interfaces usando tecnologias modernas, unindo design visual, performance, responsividade e boas práticas de front-end.",
    icon: Code2,
  },
];

export default function ServicesPage() {
  return (
    <>
      <Header />

      <main className="bg-[#F6F3ED] text-[#171717]">
        <section className="relative overflow-hidden px-8 pb-28 pt-40">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.045)_1px,transparent_1px)] bg-[size:120px_120px]" />

          <div className="relative mx-auto max-w-[1500px]">
            <Link
              href="/#servicos"
              className="mb-16 inline-flex items-center gap-3 font-body text-xs font-bold uppercase tracking-[0.18em] text-black/45"
            >
              <ArrowLeft size={16} />
              Voltar para home
            </Link>

            <p className="font-body mb-8 text-xs font-bold uppercase tracking-[0.35em] text-[#264D3E]">
              Serviços
            </p>

            <h1 className="font-clash max-w-6xl text-6xl font-medium leading-[0.92] tracking-[-0.05em] md:text-8xl">
              Soluções para criar marcas, interfaces e experiências digitais.
            </h1>

            <p className="font-body mt-10 max-w-2xl text-lg leading-relaxed text-black/55">
              Atuo entre estratégia, identidade visual, UI/UX e desenvolvimento
              front-end para transformar ideias em produtos digitais completos,
              funcionais e memoráveis.
            </p>
          </div>
        </section>

        <section className="px-8 py-28">
          <div className="mx-auto grid max-w-[1500px] gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.title}
                  className="group grid gap-10 rounded-[36px] border border-black/10 bg-white/40 p-8 transition duration-300 hover:bg-[#264D3E] hover:text-white lg:grid-cols-[100px_0.8fr_1.1fr]"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-black/10 group-hover:border-white/20">
                    <Icon size={24} strokeWidth={1.6} />
                  </div>

                  <div>
                    <p className="font-body mb-5 text-xs font-bold uppercase tracking-[0.22em] text-[#264D3E] group-hover:text-white/45">
                      0{index + 1}
                    </p>

                    <h2 className="font-clash text-4xl font-medium tracking-[-0.04em] md:text-5xl">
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

        <section className="px-8 pb-32">
          <div className="mx-auto max-w-[1500px] rounded-[48px] bg-[#050B09] p-12 text-white lg:p-20">
            <p className="font-body mb-6 text-xs font-bold uppercase tracking-[0.3em] text-white/35">
              Vamos conversar
            </p>

            <h2 className="font-clash max-w-4xl text-5xl font-medium leading-[1] tracking-[-0.04em] md:text-7xl">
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
