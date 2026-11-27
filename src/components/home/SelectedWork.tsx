import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { additionalClients, complementaryWork, editorialCases } from "../../data/editorialCases";
import FadeIn from "../animations/FadeIn";
import Reveal from "../animations/Reveal";

export default function SelectedWork() {
  return (
    <section data-theme="light" className="bg-[#F6F3ED] px-5 py-20 text-[#171717] sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1fr] lg:gap-16">
          <div>
            <p className="font-body mb-6 text-xs font-bold uppercase tracking-[0.3em] text-[#264D3E]">Design além da interface</p>
            <h2 className="font-clash max-w-4xl text-4xl font-medium leading-[1] tracking-[-0.04em] sm:text-5xl md:text-7xl">
              <Reveal>Marcas também vivem</Reveal>
              <Reveal delay={0.08}>fora da tela.</Reveal>
            </h2>
          </div>
          <FadeIn className="flex items-end">
            <p className="font-body max-w-xl text-base leading-relaxed text-black/60 md:text-lg">
              Embalagens, campanhas, conteúdo e comunicação comercial fazem parte da mesma prática que orienta meus projetos digitais: entender a marca, organizar a mensagem e construir uma linguagem coerente.
            </p>
          </FadeIn>
        </div>

        <div className="mt-16 border-t border-black/15 md:mt-20">
          {editorialCases.map((study, index) => (
            <div key={study.slug} className="grid items-center gap-5 border-b border-black/15 py-7 md:grid-cols-[4rem_7rem_1fr_1fr] md:gap-8 md:py-9">
              <span className="font-body text-xs text-black/35">{String(index + 1).padStart(2, "0")}</span>
              <Image src={study.logo} alt="" width={500} height={500} sizes="96px" loading="lazy" className="h-16 w-20 object-contain md:h-20 md:w-24" />
              <div>
                <h3 className="font-clash text-2xl font-medium tracking-[-0.03em] sm:text-3xl">{study.title}</h3>
                <p className="font-body mt-2 text-xs text-black/45">{study.category}</p>
              </div>
              <div>
                <p className="font-body max-w-lg text-sm leading-relaxed text-black/60">{study.introduction}</p>
                {(process.env.NODE_ENV === "development" || (study.status === "published" && study.media.length > 0)) && (
                  <Link href={`/projetos/${study.slug}`} className="font-body mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#264D3E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#264D3E]">
                    {study.status === "published" && study.media.length > 0 ? "Ver estudo" : "Prévia do estudo"} <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 grid gap-12 border-t border-black/15 pt-8 lg:grid-cols-[0.55fr_1.45fr]">
          <div>
            <p className="font-body mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#264D3E]">Outras colaborações</p>
            <h3 className="font-clash max-w-sm text-3xl font-medium leading-[1.05] tracking-[-0.03em] sm:text-4xl">Escopos diferentes, a mesma atenção ao contexto.</h3>
          </div>
          <div className="grid gap-x-10 sm:grid-cols-2">
            {complementaryWork.map((work) => (
              <div key={work.title} className="border-b border-black/10 py-5">
                <div className="flex items-center gap-4">
                  {work.logo && <Image src={work.logo} alt="" width={500} height={500} sizes="40px" loading="lazy" className="h-10 w-10 object-contain" />}
                  <h4 className="font-clash text-xl font-medium">{work.title}</h4>
                </div>
                <p className="font-body mt-3 text-sm leading-relaxed text-black/55">{work.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-black/10 pt-6 font-body text-xs uppercase tracking-[0.14em] text-black/45">
          {additionalClients.map((client) => <span key={client}>{client}</span>)}
        </div>
      </div>
    </section>
  );
}
