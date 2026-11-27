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

const project = projects.find((item) => item.slug === "tropdan")!;

export const metadata: Metadata = {
  title: "Tropdan — E-commerce e comunicação digital | Maria Espigiorin",
  description: "Case Tropdan: e-commerce desenvolvido do zero, UI/UX, integrações, direção visual e social media design.",
};

const projectInfo = [
  ["Cliente", "Tropdan"],
  ["Área", "Alimentos & E-commerce"],
  ["Minha atuação", "UI/UX\nE-commerce\nDesenvolvimento\nDireção visual\nSocial media"],
  ["Ano", "2026"],
];

const challengeConcepts = [
  ["Comprar", "Experiência simples para o consumidor."],
  ["Operar", "Controle para quem administra a loja."],
  ["Crescer", "Uma estrutura preparada para evoluir."],
];

const roles = [
  [
    "Estratégia & estrutura",
    "Arquitetura das páginas, organização da experiência e definição dos principais fluxos do e-commerce.",
  ],
  [
    "UI/UX & Web Design",
    "Construção da interface, hierarquia visual, navegação, catálogo e experiência de compra.",
  ],
  [
    "Desenvolvimento",
    "Implementação do e-commerce e da estrutura administrativa responsável pela operação.",
  ],
  [
    "Integrações",
    "Pagamentos, logística, automações e serviços necessários para conectar a loja à operação real.",
  ],
  [
    "Design Digital",
    "Continuidade visual da marca em conteúdos e materiais utilizados na comunicação digital.",
  ],
  [
    "Diagnóstico & conteúdo",
    "Auditoria do Instagram, análise de concorrentes e do comportamento do público para orientar o planejamento editorial.",
  ],
  [
    "Social media design",
    "Peças para campanhas comerciais e institucionais, produtos, alimentação saudável e bastidores da produção.",
  ],
];

const profileDiagnostic = [
  ["9.987", "seguidores"],
  ["81 mil", "de alcance"],
  ["19,7 mil", "alcance da melhor publicação"],
  ["71,3%", "público feminino"],
];

const tropdanProducts = [
  "Bananinha Tropdan", "Banana Passa", "Sublime", "Divina", "Trop Energia",
];

const editorialFronts = [
  ["Marca", "A trajetória de uma empresa familiar e as pessoas por trás da produção."],
  ["Produto", "Apresentação da linha e de diferentes momentos de consumo."],
  ["Conteúdo", "Alimentação saudável, processos e bastidores da produção."],
  ["Campanhas", "Ações comerciais e institucionais conectadas ao calendário editorial."],
];

const resultPoints = [
  ["Experiência", "Uma jornada de compra clara e organizada."],
  ["Operação", "Gestão centralizada de produtos, pedidos e estoque."],
  [
    "Consistência",
    "Uma linguagem visual conectando e-commerce e comunicação.",
  ],
];

const commerceFlow = ["E-commerce", "Pagamento", "Pedidos", "Logística"];

const operationLayer = ["Administração", "Estoque", "Automação", "Dados"];

const tropdanAssets = {
  productPage: {
    src: "/clients/tropdan/PaginaProdutos.png",
    alt: "Página de produto do e-commerce Tropdan",
    width: 1865,
    height: 925,
  },
  categoryPage: {
    src: "/clients/tropdan/PaginaCategorias.png",
    alt: "Página de categoria do e-commerce Tropdan",
    width: 1862,
    height: 922,
  },
  cartPage: {
    src: "/clients/tropdan/PaginaCarinho.png",
    alt: "Carrinho e checkout do e-commerce Tropdan",
    width: 1861,
    height: 922,
  },
  adminDashboard: {
    src: "/clients/tropdan/AdminDash.png",
    alt: "Dashboard administrativo da Tropdan",
    width: 1878,
    height: 927,
  },
  adminProducts: {
    src: "/clients/tropdan/AdminProduto.png",
    alt: "Tela administrativa de produtos da Tropdan",
    width: 1885,
    height: 920,
  },
  adminOrders: {
    src: "/clients/tropdan/AdminPedidos.png",
    alt: "Tela administrativa de pedidos da Tropdan",
    width: 1876,
    height: 922,
  },
  adminStock: {
    src: "/clients/tropdan/AdminEstoque.png",
    alt: "Tela administrativa de estoque da Tropdan",
    width: 1877,
    height: 929,
  },
  homeMobile: {
    src: "/clients/tropdan/HomeMobile.jpeg",
    alt: "Home mobile do e-commerce Tropdan",
    width: 738,
    height: 1600,
  },
  productMobile: {
    src: "/clients/tropdan/ProdutoMobile.jpeg",
    alt: "Página de produto mobile do e-commerce Tropdan",
    width: 738,
    height: 1600,
  },
  cartMobile: {
    src: "/clients/tropdan/CarrinhoMobile.jpeg",
    alt: "Carrinho mobile do e-commerce Tropdan",
    width: 738,
    height: 1600,
  },
  detailOne: {
    src: "/clients/tropdan/Detalhe1.png",
    alt: "Detalhe visual da interface Tropdan",
    width: 1588,
    height: 881,
  },
  detailTwo: {
    src: "/clients/tropdan/Detalhe2.png",
    alt: "Detalhe visual da experiência Tropdan",
    width: 1521,
    height: 607,
  },
  detailThree: {
    src: "/clients/tropdan/Detalhe3.png",
    alt: "Detalhe visual do projeto Tropdan",
    width: 878,
    height: 282,
  },
};

const integrations = [
  {
    name: "Mercado Pago",
    src: "/projects/tropdan/integrations/mercado-pago.svg",
    width: 1049,
    height: 425,
    className: "h-8 md:h-10",
  },
  {
    name: "Resend",
    src: "/projects/tropdan/integrations/resend.svg",
    width: 320,
    height: 88,
    className: "h-7 md:h-8",
  },
  {
    name: "Melhor Envio",
    src: "/projects/tropdan/integrations/melhor-envio.png",
    width: 2800,
    height: 1400,
    className: "h-10 md:h-12",
  },
];

const socialPosts = [
  {
    src: "/clients/tropdan/postTropdan1.jpeg",
    alt: "Arte para Instagram da Tropdan",
    width: 1024,
    height: 1280,
  },
  {
    src: "/clients/tropdan/postTropdan2.jpeg",
    alt: "Arte para Instagram da Tropdan",
    width: 1122,
    height: 1402,
  },
  {
    src: "/clients/tropdan/postTropdan3.jpeg",
    alt: "Arte para Instagram da Tropdan",
    width: 1024,
    height: 1280,
  },
  {
    src: "/clients/tropdan/postTropdan4.jpeg",
    alt: "Arte para Instagram da Tropdan",
    width: 1024,
    height: 1280,
  },
  {
    src: "/clients/tropdan/postTropdan5.jpeg",
    alt: "Arte para Instagram da Tropdan",
    width: 1024,
    height: 1280,
  },
  {
    src: "/clients/tropdan/postTropdan6.jpeg",
    alt: "Arte para Instagram da Tropdan",
    width: 1080,
    height: 1350,
  },
];

const feedbackScreenshots = [
  {
    src: "/clients/tropdan/FeedTropdan1.jpeg",
    alt: "Feedback de cliente sobre o projeto Tropdan",
    width: 1179,
    height: 464,
  },
  {
    src: "/clients/tropdan/FeedTropdan2.jpeg",
    alt: "Feedback de cliente sobre o projeto Tropdan",
    width: 1179,
    height: 1345,
  },
  {
    src: "/clients/tropdan/FeedTropdan3.jpeg",
    alt: "Feedback de cliente sobre o projeto Tropdan",
    width: 1179,
    height: 461,
  },
];

function CaseLabel({
  children,
  dark = false,
}: {
  children: string;
  dark?: boolean;
}) {
  return (
    <p
      className={`font-body mb-6 text-xs font-bold uppercase tracking-[0.3em] ${
        dark ? "text-white/35" : "text-[#264D3E]"
      }`}
    >
      {children}
    </p>
  );
}

function CaseAssetImage({
  src,
  alt,
  width,
  height,
  sizes = "(max-width: 768px) 100vw, 1500px",
  className = "",
  imageClassName = "",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  className?: string;
  imageClassName?: string;
}) {
  return (
    <FadeIn
      className={`overflow-hidden rounded-[28px] border border-black/10 bg-[#EFEAE0] md:rounded-[36px] ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        className={`h-auto w-full object-contain ${imageClassName}`}
        loading="lazy"
      />
    </FadeIn>
  );
}

function CaseImage({
  src,
  alt,
  ratio = "aspect-[16/10]",
  className = "",
}: {
  src: string;
  alt: string;
  ratio?: string;
  className?: string;
}) {
  return (
    <FadeIn
      className={`${ratio} overflow-hidden rounded-[28px] bg-white/50 md:rounded-[36px] ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        width={1600}
        height={1000}
        sizes="(max-width: 768px) 100vw, 1500px"
        className="h-full w-full object-cover"
        loading="lazy"
      />
    </FadeIn>
  );
}

export default function TropdanPage() {
  return (
    <>
      <Header />

      <main data-theme="light" className="bg-[#F6F3ED] text-[#171717]">
        <section
          data-theme="light"
          className="px-5 pb-20 pt-32 sm:px-6 md:px-8 md:pb-28 md:pt-40"
        >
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
              <Reveal>Tropdan</Reveal>
              <Reveal delay={0.08}>E-commerce, operação</Reveal>
              <Reveal delay={0.16}>e experiência digital.</Reveal>
            </h1>

            <div className="mt-10 grid gap-8 lg:mt-12 lg:grid-cols-[0.8fr_1fr]">
              <FadeIn>
                <p className="font-body max-w-xl text-base leading-relaxed text-black/60 md:text-lg">
                  E-commerce desenvolvido do zero para a Tropdan, conectando
                  experiência de compra, gestão da operação, integrações e
                  comunicação da marca em uma única estrutura.
                </p>
              </FadeIn>

              <div className="grid grid-cols-1 gap-6 font-body text-sm min-[430px]:grid-cols-2">
                {projectInfo.map(([label, value]) => (
                  <div key={label}>
                    <p className="text-black/35">{label}</p>
                    <p className="mt-2 whitespace-pre-line">{value}</p>
                  </div>
                ))}
              </div>
            </div>

            <FadeIn
              data-cursor="Projeto"
              className="mt-12 aspect-[16/10] max-h-[760px] overflow-hidden rounded-[28px] bg-white/50 md:mt-20 md:rounded-[40px]"
            >
              <Image
                src={project.cover}
                alt="Tropdan e-commerce"
                width={1600}
                height={1000}
                sizes="(max-width: 768px) 100vw, 1500px"
                className="h-full w-full object-cover"
                priority
              />
            </FadeIn>
          </div>
        </section>

        <section
          data-theme="light"
          className="px-5 py-20 sm:px-6 md:px-8 md:py-28"
        >
          <div className="mx-auto grid max-w-[1500px] gap-14 lg:grid-cols-[0.78fr_1fr] lg:gap-20">
            <FadeIn>
              <CaseLabel>Contexto</CaseLabel>
              <h2 className="font-clash text-4xl font-medium leading-[1] tracking-[-0.04em] sm:text-5xl md:text-6xl">
                <Reveal>Uma marca consolidada no físico,</Reveal>
                <Reveal delay={0.08}>
                  expandindo sua presença no digital.
                </Reveal>
              </h2>
            </FadeIn>

            <FadeIn className="space-y-6 font-body text-base leading-relaxed text-black/60 md:text-lg">
              <p>
                A Tropdan possui uma linha ampla de produtos derivados da banana
                e uma presença construída ao longo dos anos no mercado.
              </p>
              <p>
                O projeto surgiu da necessidade de levar essa estrutura também
                para o ambiente digital, criando não apenas uma vitrine para os
                produtos, mas um canal preparado para venda, gestão e crescimento
                da marca.
              </p>
            </FadeIn>
          </div>

          <div className="mx-auto mt-14 max-w-[1500px] md:mt-20">
            <CaseImage
              src={project.gallery[0]}
              alt="Produtos e marca Tropdan"
              ratio="aspect-[16/9]"
            />
          </div>
        </section>

        <section
          data-theme="dark"
          className="bg-[#050B09] px-5 py-20 text-white sm:px-6 md:px-8 md:py-28"
        >
          <div className="mx-auto max-w-[1500px]">
            <CaseLabel dark>O desafio</CaseLabel>
            <div className="grid gap-12 lg:grid-cols-[0.9fr_0.8fr] lg:gap-20">
              <h2 className="font-clash max-w-4xl text-4xl font-medium leading-[1] tracking-[-0.04em] sm:text-5xl md:text-7xl">
                <Reveal>Transformar presença digital</Reveal>
                <Reveal delay={0.08}>em uma operação de</Reveal>
                <Reveal delay={0.16}>e-commerce completa.</Reveal>
              </h2>
              <FadeIn>
                <p className="font-body text-base leading-relaxed text-white/60 md:text-lg">
                  O desafio não era simplesmente colocar produtos em uma página.
                  Era necessário conectar catálogo, experiência de compra,
                  pagamentos, frete, estoque, pedidos e administração sem perder
                  a identidade e a simplicidade da marca.
                </p>
              </FadeIn>
            </div>

            <div className="mt-14 grid border-t border-white/10 md:mt-20 md:grid-cols-3">
              {challengeConcepts.map(([title, text], index) => (
                <FadeIn
                  key={title}
                  delay={index * 0.08}
                  className="border-b border-white/10 py-8 md:border-b-0 md:border-r md:px-8 md:last:border-r-0"
                >
                  <p className="font-clash text-5xl font-medium text-white/20">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="font-body mt-8 text-sm font-bold uppercase tracking-[0.24em]">
                    {title}
                  </h3>
                  <p className="font-body mt-4 leading-relaxed text-white/55">
                    {text}
                  </p>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        <section
          data-theme="light"
          className="px-5 py-20 sm:px-6 md:px-8 md:py-28"
        >
          <div className="mx-auto max-w-[1500px]">
            <CaseLabel>Minha atuação</CaseLabel>
            <h2 className="font-clash max-w-4xl text-4xl font-medium leading-[1] tracking-[-0.04em] sm:text-5xl md:text-7xl">
              <Reveal>Do conceito à operação.</Reveal>
            </h2>

            <div className="mt-12 border-t border-black/10 md:mt-16">
              {roles.map(([title, text], index) => (
                <FadeIn
                  key={title}
                  delay={index * 0.04}
                  className="grid gap-5 border-b border-black/10 py-8 md:grid-cols-[0.22fr_0.5fr_1fr] md:gap-10 md:py-10"
                >
                  <p className="font-clash text-4xl font-medium text-black/20">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="font-clash text-2xl font-medium tracking-[-0.03em] md:text-3xl">
                    {title}
                  </h3>
                  <p className="font-body max-w-2xl leading-relaxed text-black/55">
                    {text}
                  </p>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        <section
          data-theme="light"
          className="px-5 py-20 sm:px-6 md:px-8 md:py-28"
        >
          <div className="mx-auto max-w-[1500px]">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1fr]">
              <FadeIn>
                <CaseLabel>E-commerce</CaseLabel>
                <h2 className="font-clash max-w-4xl text-4xl font-medium leading-[1] tracking-[-0.04em] sm:text-5xl md:text-7xl">
                  <Reveal>Uma experiência simples para</Reveal>
                  <Reveal delay={0.08}>descobrir, escolher e comprar.</Reveal>
                </h2>
              </FadeIn>
              <FadeIn>
                <p className="font-body max-w-2xl text-base leading-relaxed text-black/60 md:text-lg">
                  A interface foi construída para apresentar o universo de
                  produtos da Tropdan de forma clara, facilitando a descoberta
                  das categorias e reduzindo atritos durante a compra.
                </p>
              </FadeIn>
            </div>

            <div className="mt-14 grid gap-6 md:mt-20">
              <CaseImage
                src={project.gallery[1]}
                alt="Home desktop Tropdan"
                ratio="aspect-[16/10]"
              />
              <div className="grid gap-6 md:grid-cols-2">
                <CaseAssetImage
                  {...tropdanAssets.productPage}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <CaseAssetImage
                  {...tropdanAssets.categoryPage}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <CaseAssetImage {...tropdanAssets.cartPage} />
            </div>
          </div>
        </section>

        <section
          data-theme="dark"
          className="bg-[#06241C] px-5 py-20 text-white sm:px-6 md:px-8 md:py-28"
        >
          <div className="mx-auto max-w-[1500px]">
            <div className="grid gap-10 lg:grid-cols-[0.75fr_1fr]">
              <FadeIn>
                <CaseLabel dark>Responsividade</CaseLabel>
                <h2 className="font-clash max-w-3xl text-4xl font-medium leading-[1] tracking-[-0.04em] sm:text-5xl md:text-7xl">
                  <Reveal>A mesma experiência</Reveal>
                  <Reveal delay={0.08}>em qualquer tela.</Reveal>
                </h2>
              </FadeIn>
              <FadeIn>
                <p className="font-body max-w-xl text-base leading-relaxed text-white/58 md:text-lg">
                  Do catálogo ao checkout, a experiência foi adaptada para
                  manter clareza, hierarquia e facilidade de navegação também no
                  mobile.
                </p>
              </FadeIn>
            </div>

            <div className="mt-14 grid gap-6 sm:grid-cols-3 md:mt-20 md:gap-10">
              <CaseAssetImage
                {...tropdanAssets.homeMobile}
                sizes="(max-width: 640px) 100vw, 30vw"
                className="border-white/10 bg-white/[0.035]"
              />
              <CaseAssetImage
                {...tropdanAssets.productMobile}
                sizes="(max-width: 640px) 100vw, 30vw"
                className="border-white/10 bg-white/[0.035] sm:mt-12"
              />
              <CaseAssetImage
                {...tropdanAssets.cartMobile}
                sizes="(max-width: 640px) 100vw, 30vw"
                className="border-white/10 bg-white/[0.035]"
              />
            </div>
          </div>
        </section>

        <section
          data-theme="light"
          className="px-5 py-20 sm:px-6 md:px-8 md:py-28"
        >
          <div className="mx-auto max-w-[1500px]">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1fr]">
              <FadeIn>
                <CaseLabel>Por trás da experiência</CaseLabel>
                <h2 className="font-clash max-w-4xl text-4xl font-medium leading-[1] tracking-[-0.04em] sm:text-5xl md:text-7xl">
                  <Reveal>A loja que o cliente vê.</Reveal>
                  <Reveal delay={0.08}>
                    A operação que a marca controla.
                  </Reveal>
                </h2>
              </FadeIn>
              <FadeIn>
                <p className="font-body max-w-2xl text-base leading-relaxed text-black/60 md:text-lg">
                  Enquanto o consumidor encontra uma experiência simples de
                  compra, a estrutura administrativa concentra as informações
                  necessárias para acompanhar e operar o e-commerce.
                </p>
              </FadeIn>
            </div>

            <div className="mt-14 grid gap-6 md:mt-20">
              <CaseAssetImage {...tropdanAssets.adminDashboard} />
              <div className="grid gap-6 lg:grid-cols-3">
                <CaseAssetImage
                  {...tropdanAssets.adminProducts}
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
                <CaseAssetImage
                  {...tropdanAssets.adminOrders}
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
                <CaseAssetImage
                  {...tropdanAssets.adminStock}
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              </div>
            </div>
          </div>
        </section>

        <section
          data-theme="light"
          className="px-5 py-20 sm:px-6 md:px-8 md:py-28"
        >
          <div className="mx-auto max-w-[1500px]">
            <CaseLabel>Ecossistema</CaseLabel>
            <h2 className="font-clash max-w-4xl text-4xl font-medium leading-[1] tracking-[-0.04em] sm:text-5xl md:text-7xl">
              <Reveal>Diferentes sistemas.</Reveal>
              <Reveal delay={0.08}>Uma única operação.</Reveal>
            </h2>

            <div className="mt-14 md:mt-20">
              <FadeIn className="border-y border-black/10 py-8 md:py-10">
                <div className="grid gap-6 lg:grid-cols-[1fr_auto_1fr] lg:items-stretch lg:gap-10">
                  <div>
                    <p className="font-body mb-6 text-[11px] font-bold uppercase tracking-[0.24em] text-black/35">
                      Estrutura do e-commerce
                    </p>
                    <div className="grid gap-0 md:grid-cols-4 lg:grid-cols-1">
                      {commerceFlow.map((item, index) => (
                        <div
                          key={item}
                          className="grid grid-cols-[48px_1fr] items-center border-t border-black/10 py-5 last:border-b md:block md:border-b md:border-l md:border-t-0 md:px-5 lg:grid lg:grid-cols-[64px_1fr] lg:border-l-0 lg:border-t lg:px-0"
                        >
                          <span className="font-clash text-3xl font-medium text-black/20">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="font-body text-sm font-bold uppercase tracking-[0.2em] text-black/70">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="hidden w-px bg-black/10 lg:block" />

                  <div>
                    <p className="font-body mb-6 text-[11px] font-bold uppercase tracking-[0.24em] text-black/35">
                      Camada operacional
                    </p>
                    <div className="grid gap-0 md:grid-cols-4 lg:grid-cols-1">
                      {operationLayer.map((item) => (
                        <div
                          key={item}
                          className="border-t border-black/10 py-5 last:border-b md:border-b md:border-l md:border-t-0 md:px-5 lg:border-l-0 lg:border-t lg:px-0"
                        >
                          <span className="font-body text-sm font-bold uppercase tracking-[0.2em] text-black/55">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-10 flex items-center gap-5 md:mt-12">
                  <div className="h-px flex-1 bg-black/10" />
                  <p className="font-body text-[10px] font-bold uppercase tracking-[0.24em] text-[#264D3E]">
                    Operação integrada
                  </p>
                  <div className="h-px flex-1 bg-black/10" />
                </div>
              </FadeIn>

              <FadeIn
                delay={0.08}
                className="border-b border-black/10 py-8 md:py-10"
              >
                <div className="grid gap-8 lg:grid-cols-[0.35fr_1fr] lg:items-center">
                  <p className="font-body mb-5 text-xs font-bold uppercase tracking-[0.24em] text-black/35">
                    Integrações utilizadas
                  </p>
                  <div className="flex flex-wrap items-center gap-x-12 gap-y-8">
                    {integrations.map((item) => (
                      <div
                        key={item.name}
                        className="flex h-16 w-[150px] items-center justify-center"
                      >
                        <Image
                          src={item.src}
                          alt={`Logo ${item.name}`}
                          width={item.width}
                          height={item.height}
                          sizes="150px"
                          className={`${item.className} w-auto max-w-full object-contain opacity-70 grayscale`}
                          loading="lazy"
                          unoptimized={item.src.endsWith(".svg")}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        <section
          data-theme="light"
          className="px-5 py-20 sm:px-6 md:px-8 md:py-28"
        >
          <div className="mx-auto max-w-[1500px]">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1fr]">
              <FadeIn>
                <CaseLabel>Design digital</CaseLabel>
                <h2 className="font-clash max-w-4xl text-4xl font-medium leading-[1] tracking-[-0.04em] sm:text-5xl md:text-7xl">
                  <Reveal>Uma presença que continua</Reveal>
                  <Reveal delay={0.08}>além da plataforma.</Reveal>
                </h2>
              </FadeIn>
              <FadeIn>
                <p className="font-body max-w-2xl text-base leading-relaxed text-black/60 md:text-lg">
                  O trabalho também abrange direção visual e social media
                  design. A auditoria do Instagram, a análise de concorrentes
                  e a leitura do público orientaram o planejamento editorial
                  e a criação de campanhas comerciais e institucionais.
                </p>
              </FadeIn>
            </div>

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-6 lg:items-start">
              {socialPosts.map((post, index) => (
                <CaseAssetImage
                  key={post.src}
                  {...post}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                  className={
                    index === 1 || index === 4
                      ? "lg:col-span-2 lg:mt-16"
                      : "lg:col-span-2"
                  }
                />
              ))}
            </div>
          </div>
        </section>

        <section data-theme="dark" className="bg-[#050B09] px-5 py-20 text-white sm:px-6 md:px-8 md:py-28">
          <div className="mx-auto max-w-[1500px]">
            <CaseLabel dark>Diagnóstico do perfil · maio de 2026</CaseLabel>
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1fr] lg:gap-20">
              <h2 className="font-clash max-w-4xl text-4xl font-medium leading-[1] tracking-[-0.04em] sm:text-5xl md:text-7xl">
                <Reveal>Antes de criar,</Reveal>
                <Reveal delay={0.08}>entender o público.</Reveal>
              </h2>
              <FadeIn className="space-y-5 font-body text-base leading-relaxed text-white/65 md:text-lg">
                <p>A auditoria reuniu dados do Instagram, observação de concorrentes e análise do comportamento do público para orientar a comunicação.</p>
                <p>Os números abaixo descrevem o perfil no momento do diagnóstico. Não representam crescimento ou resultado atribuído ao trabalho.</p>
              </FadeIn>
            </div>
            <div className="mt-14 grid border-t border-white/15 sm:grid-cols-2 lg:grid-cols-4">
              {profileDiagnostic.map(([value, label]) => (
                <div key={label} className="border-b border-white/15 py-8 sm:pr-6 lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0">
                  <p className="font-clash text-4xl font-medium tracking-[-0.04em] sm:text-5xl">{value}</p>
                  <p className="font-body mt-3 text-xs uppercase tracking-[0.16em] text-white/50">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section data-theme="light" className="px-5 py-20 sm:px-6 md:px-8 md:py-28">
          <div className="mx-auto max-w-[1500px]">
            <CaseLabel>Planejamento editorial</CaseLabel>
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1fr] lg:gap-20">
              <h2 className="font-clash max-w-3xl text-4xl font-medium leading-[1] tracking-[-0.04em] sm:text-5xl md:text-7xl">
                <Reveal>Produto, origem</Reveal>
                <Reveal delay={0.08}>e cotidiano.</Reveal>
              </h2>
              <FadeIn>
                <p className="font-body max-w-2xl text-base leading-relaxed text-black/60 md:text-lg">
                  O plano articula a história familiar da Tropdan, a linha de produtos, conteúdos sobre alimentação saudável e os bastidores da produção. Essas frentes dão contexto às campanhas e às peças exibidas acima.
                </p>
              </FadeIn>
            </div>
            <div className="mt-14 grid border-t border-black/10 md:grid-cols-2">
              {editorialFronts.map(([title, description], index) => (
                <div key={title} className={`border-b border-black/10 py-7 md:px-8 ${index % 2 === 0 ? "md:border-r md:pl-0" : "md:pr-0"}`}>
                  <h3 className="font-clash text-2xl font-medium">{title}</h3>
                  <p className="font-body mt-3 max-w-lg text-sm leading-relaxed text-black/55">{description}</p>
                </div>
              ))}
            </div>
            <div className="mt-12 border-t border-black/10 pt-6">
              <p className="font-body text-xs font-bold uppercase tracking-[0.18em] text-black/45">Produtos trabalhados</p>
              <ul className="mt-5 flex flex-wrap gap-x-7 gap-y-3 font-body text-sm text-black/70">
                {tropdanProducts.map((product) => <li key={product}>{product}</li>)}
              </ul>
            </div>
            {process.env.NODE_ENV === "development" && (
              <div className="font-body mt-12 grid gap-5 text-sm text-black/45 md:grid-cols-[1.4fr_0.6fr]">
                <div className="flex min-h-48 items-center justify-center border border-dashed border-black/20 px-6 text-center">
                  Adicionar o calendário editorial real
                </div>
                <div className="flex min-h-48 items-center justify-center border border-dashed border-black/20 px-6 text-center">
                  Adicionar carrosséis documentados
                </div>
              </div>
            )}
          </div>
        </section>

        <section
          data-theme="light"
          className="px-5 py-20 sm:px-6 md:px-8 md:py-28"
        >
          <div className="mx-auto max-w-[1500px]">
            <CaseLabel>Detalhes</CaseLabel>
            <h2 className="font-clash max-w-4xl text-4xl font-medium leading-[1] tracking-[-0.04em] sm:text-5xl md:text-7xl">
              <Reveal>Construído nos pequenos</Reveal>
              <Reveal delay={0.08}>pontos de contato.</Reveal>
            </h2>

            <div className="mt-14 grid gap-6 lg:grid-cols-[0.72fr_1.2fr_0.72fr] lg:items-center">
              <CaseAssetImage
                {...tropdanAssets.detailOne}
                className="lg:scale-[0.92]"
                sizes="(max-width: 1024px) 100vw, 24vw"
              />
              <CaseAssetImage
                {...tropdanAssets.detailTwo}
                className="lg:scale-105"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <CaseAssetImage
                {...tropdanAssets.detailThree}
                className="lg:scale-[0.92]"
                sizes="(max-width: 1024px) 100vw, 24vw"
              />
            </div>
          </div>
        </section>

        <section
          data-theme="light"
          className="px-5 py-20 sm:px-6 md:px-8 md:py-28"
        >
          <div className="mx-auto max-w-[1500px]">
            <CaseLabel>Feedback</CaseLabel>
            <h2 className="font-clash max-w-4xl text-4xl font-medium leading-[1] tracking-[-0.04em] sm:text-5xl md:text-6xl">
              <Reveal>O projeto também se constrói</Reveal>
              <Reveal delay={0.08}>
                na relação com quem está do outro lado.
              </Reveal>
            </h2>

            <div className="mt-12 grid gap-6 lg:grid-cols-[0.82fr_1.16fr_0.82fr] lg:items-start">
              {feedbackScreenshots.map((feedback, index) => (
                <CaseAssetImage
                  key={feedback.src}
                  {...feedback}
                  sizes={
                    index === 1
                      ? "(max-width: 1024px) 100vw, 38vw"
                      : "(max-width: 1024px) 100vw, 27vw"
                  }
                  className={
                    index === 1 ? "lg:scale-105" : "lg:mt-10 lg:scale-[0.88]"
                  }
                  imageClassName="bg-white"
                />
              ))}
            </div>
          </div>
        </section>

        <section
          data-theme="dark"
          className="bg-[#264D3E] px-5 py-20 text-white sm:px-6 md:px-8 md:py-28"
        >
          <div className="mx-auto max-w-[1500px]">
            <CaseLabel dark>Resultado</CaseLabel>
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1fr]">
              <h2 className="font-clash max-w-5xl text-4xl font-medium leading-[1] tracking-[-0.04em] sm:text-5xl md:text-7xl">
                <Reveal>Uma estrutura digital preparada</Reveal>
                <Reveal delay={0.08}>para vender, operar e crescer.</Reveal>
              </h2>
              <FadeIn>
                <p className="font-body max-w-2xl text-base leading-relaxed text-white/68 md:text-lg">
                  O projeto transformou diferentes necessidades da Tropdan em
                  uma experiência integrada: uma loja para o consumidor, uma
                  estrutura de gestão para a operação e uma presença visual
                  consistente para a marca.
                </p>
              </FadeIn>
            </div>

            <div className="mt-14 grid border-t border-white/15 md:grid-cols-3">
              {resultPoints.map(([title, text], index) => (
                <FadeIn
                  key={title}
                  delay={index * 0.08}
                  className="border-b border-white/15 py-8 md:border-b-0 md:border-r md:px-8 md:last:border-r-0"
                >
                  <h3 className="font-body text-sm font-bold uppercase tracking-[0.24em]">
                    {title}
                  </h3>
                  <p className="font-body mt-4 leading-relaxed text-white/62">
                    {text}
                  </p>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        <section
          data-theme="light"
          className="px-5 py-20 sm:px-6 md:px-8 md:py-28"
        >
          <div className="mx-auto max-w-[1500px]">
            <p className="font-body mb-8 text-xs font-bold uppercase tracking-[0.3em] text-[#264D3E]">
              Tropdan - 2026
            </p>
            <h2 className="font-clash max-w-5xl text-5xl font-medium leading-[0.95] tracking-[-0.04em] sm:text-6xl md:text-8xl">
              <Reveal>Do produto na prateleira</Reveal>
              <Reveal delay={0.08}>à experiência digital.</Reveal>
            </h2>

            <MagneticButton className="inline-flex">
              <Link
                href="/#projetos"
                data-cursor="Ver case"
                className="mt-12 inline-flex items-center gap-4 font-body text-xs font-bold uppercase tracking-[0.18em] text-black/60"
              >
                Ver outros projetos
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-black/15">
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
