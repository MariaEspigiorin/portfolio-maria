import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import FadeIn from "../../../components/animations/FadeIn";
import Reveal from "../../../components/animations/Reveal";
import Footer from "../../../components/layout/Footer";
import Header from "../../../components/layout/Header";
import { editorialCases } from "../../../data/editorialCases";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = editorialCases.find((item) => item.slug === slug);

  if (!study) return { title: "Projeto não encontrado | Maria Espigiorin" };

  return {
    title: `${study.title} | Maria Espigiorin`,
    description: study.introduction,
    robots: study.status === "draft" || study.media.length === 0
      ? { index: false, follow: false }
      : undefined,
  };
}

export default async function EditorialCasePage({ params }: Props) {
  const { slug } = await params;
  const index = editorialCases.findIndex((item) => item.slug === slug);
  const study = editorialCases[index];

  if (!study || ((study.status === "draft" || study.media.length === 0) && process.env.NODE_ENV !== "development")) {
    notFound();
  }

  const navigableStudies = editorialCases.filter((item) =>
    process.env.NODE_ENV === "development" || (item.status === "published" && item.media.length > 0)
  );
  const currentPosition = navigableStudies.findIndex((item) => item.slug === slug);
  const nextStudy = navigableStudies[(currentPosition + 1) % navigableStudies.length];

  return (
    <>
      <Header />
      <main data-theme="light" className="bg-[#F6F3ED] text-[#171717]">
        <section className="px-5 pb-20 pt-32 sm:px-6 md:px-8 md:pb-28 md:pt-40">
          <div className="mx-auto max-w-[1500px]">
            <Link href="/#projetos" className="mb-12 inline-flex items-center gap-3 font-body text-xs font-bold uppercase tracking-[0.18em] text-black/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#264D3E] md:mb-16">
              <ArrowLeft size={16} aria-hidden="true" /> Voltar para projetos
            </Link>
            <p className="font-body mb-8 text-xs font-bold uppercase tracking-[0.3em] text-[#264D3E]">Estudo de caso · {study.category}</p>
            <div className="grid items-end gap-10 lg:grid-cols-[1.2fr_0.5fr]">
              <div>
                <h1 className="font-clash max-w-5xl text-[clamp(2.6rem,8vw,6.5rem)] font-medium leading-[0.96] tracking-[-0.045em]">
                  <Reveal>{study.title}</Reveal>
                </h1>
                <FadeIn>
                  <p className="font-body mt-10 max-w-2xl text-base leading-relaxed text-black/60 md:text-lg">{study.introduction}</p>
                </FadeIn>
              </div>
              <FadeIn className="flex items-end justify-start border-l border-black/10 pl-6 lg:justify-end">
                <Image src={study.logo} alt={`Logotipo da ${study.title}`} width={500} height={500} sizes="(max-width: 1024px) 180px, 260px" className="h-auto w-32 object-contain sm:w-44 lg:w-64" priority />
              </FadeIn>
            </div>
            <div className="mt-16 flex flex-wrap gap-x-8 gap-y-3 border-t border-black/10 pt-5 font-body text-xs font-bold uppercase tracking-[0.14em] text-black/45">
              {study.areas.map((area) => <span key={area}>{area}</span>)}
              {study.status === "draft" && <span>Prévia em desenvolvimento</span>}
            </div>
          </div>
        </section>

        <section className="border-t border-black/10 px-5 py-20 sm:px-6 md:px-8 md:py-28">
          <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-2 lg:gap-20">
            <FadeIn>
              <p className="font-body mb-6 text-xs font-bold uppercase tracking-[0.3em] text-[#264D3E]">Contexto / desafio</p>
              <h2 className="font-clash max-w-2xl text-4xl font-medium leading-[1] tracking-[-0.04em] sm:text-5xl md:text-6xl">{study.contextHeading}</h2>
            </FadeIn>
            <FadeIn className="space-y-6 font-body text-base leading-relaxed text-black/60 md:text-lg">
              <p>{study.context}</p>
              <p>{study.challenge}</p>
            </FadeIn>
          </div>
        </section>

        <section data-theme="dark" className="bg-[#050B09] px-5 py-20 text-white sm:px-6 md:px-8 md:py-28">
          <div className="mx-auto max-w-[1500px]">
            <p className="font-body mb-6 text-xs font-bold uppercase tracking-[0.3em] text-white/40">Minha atuação</p>
            <h2 className="font-clash max-w-4xl text-4xl font-medium leading-[1] tracking-[-0.04em] sm:text-5xl md:text-7xl">{study.approachHeading}</h2>
            <p className="font-body mt-8 max-w-3xl text-base leading-relaxed text-white/65 md:text-lg">{study.contribution}</p>
            <div className="mt-14 border-t border-white/15">
              {study.approach.map((item, position) => (
                <FadeIn key={item} className="grid gap-4 border-b border-white/15 py-7 md:grid-cols-[7rem_1fr] md:gap-10">
                  <span className="font-clash text-3xl text-white/25">{String(position + 1).padStart(2, "0")}</span>
                  <p className="font-body max-w-3xl leading-relaxed text-white/70">{item}</p>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-20 sm:px-6 md:px-8 md:py-28">
          <div className="mx-auto max-w-[1500px]">
            <div className="grid gap-10 lg:grid-cols-[0.75fr_1fr] lg:gap-20">
              <div>
                <p className="font-body mb-6 text-xs font-bold uppercase tracking-[0.3em] text-[#264D3E]">Campanhas / frentes</p>
                <h2 className="font-clash max-w-2xl text-4xl font-medium leading-[1] tracking-[-0.04em] sm:text-5xl md:text-7xl">{study.campaignsHeading}</h2>
              </div>
              <div className="border-t border-black/10">
                {study.campaigns.map((campaign, position) => (
                  <div key={campaign} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-black/10 py-5">
                    <span className="font-body text-xs text-black/35">{String(position + 1).padStart(2, "0")}</span>
                    <p className="font-body text-base leading-snug md:text-lg">{campaign}</p>
                  </div>
                ))}
              </div>
            </div>
            {study.products && (
              <div className="mt-20 border-t border-black/10 pt-8">
                <h3 className="font-clash text-3xl font-medium">Produtos trabalhados</h3>
                <p className="font-body mt-4 max-w-3xl text-sm leading-relaxed text-black/55">{study.productNote}</p>
                <ul className="mt-8 grid gap-3 font-body text-sm sm:grid-cols-2 lg:grid-cols-3">
                  {study.products.map((product) => <li key={product} className="border-b border-black/10 py-3">{product}</li>)}
                </ul>
              </div>
            )}
          </div>
        </section>

        {study.media.length > 0 && <section className="border-y border-black/10 px-5 py-20 sm:px-6 md:px-8 md:py-28">
          <div className="mx-auto max-w-[1500px]">
            <p className="font-body mb-6 text-xs font-bold uppercase tracking-[0.3em] text-[#264D3E]">Galeria editorial</p>
            <h2 className="font-clash max-w-4xl text-4xl font-medium leading-[1] tracking-[-0.04em] sm:text-5xl md:text-7xl">O trabalho em cada formato.</h2>
            <div className="mt-14 grid items-start gap-8 sm:grid-cols-2">
              {study.media.map((asset) => (
                <figure key={asset.src} className={asset.format === "portrait" ? "" : "sm:col-span-2"}>
                  <Image
                    src={asset.src}
                    alt={asset.alt}
                    width={asset.width}
                    height={asset.height}
                    sizes={asset.format === "portrait" ? "(max-width: 768px) 100vw, 50vw" : asset.format === "profile" ? "(max-width: 768px) 100vw, 900px" : "(max-width: 768px) 100vw, 1500px"}
                    loading="lazy"
                    className={`h-auto w-full rounded-[24px] object-contain ${asset.format === "profile" ? "mx-auto max-w-[900px]" : ""}`}
                  />
                  <figcaption className={`font-body mt-3 text-xs text-black/50 ${asset.format === "profile" ? "mx-auto max-w-[900px]" : ""}`}>{asset.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>}

        <section className="px-5 py-20 sm:px-6 md:px-8 md:py-28">
          <div className="mx-auto max-w-[1500px]">
            <p className="font-body mb-6 text-xs font-bold uppercase tracking-[0.3em] text-[#264D3E]">Entregáveis</p>
            <p className="font-clash max-w-5xl text-3xl font-medium leading-[1.15] tracking-[-0.03em] sm:text-4xl md:text-5xl">{study.delivery}</p>
            <div className="mt-14 flex flex-wrap items-center gap-8 border-t border-black/10 pt-8 font-body text-xs font-bold uppercase tracking-[0.16em]">
              <Link href="/#projetos" className="inline-flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#264D3E]">Todos os projetos <ArrowUpRight size={16} aria-hidden="true" /></Link>
              {navigableStudies.length > 1 && (
                <Link href={`/projetos/${nextStudy.slug}`} className="inline-flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#264D3E]">
                  {nextStudy.status === "published" ? "Próximo projeto" : "Próxima prévia"}: {nextStudy.title} <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
