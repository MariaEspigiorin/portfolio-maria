import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import FadeIn from "../animations/FadeIn";
import MagneticButton from "../animations/MagneticButton";
import Reveal from "../animations/Reveal";

export default function About() {
  return (
    <section id="sobre" data-theme="dark" className="bg-[#050B09] py-32 px-8">
      <FadeIn className="max-w-[1500px] mx-auto grid lg:grid-cols-2 gap-24 items-center">
        <div>
          <span className="text-[11px] uppercase tracking-[0.25em] text-white/40 font-inter">
            Sobre mim
          </span>

          <h2 className="font-clash text-white text-[68px] leading-[0.95] mt-8">
            <Reveal>Design com propósito.</Reveal>
            <Reveal delay={0.08}>
              <span className="italic text-white/75">Sempre.</span>
            </Reveal>
          </h2>

          <p className="mt-10 text-white/55 max-w-xl leading-relaxed font-inter">
            Sou designer estratégica e desenvolvedora front-end. Atuo criando
            identidades visuais, interfaces e experiências digitais com
            estética, clareza e resultado.
          </p>

          <p className="mt-6 text-white/55 max-w-xl leading-relaxed font-inter">
            Trabalho unindo branding, produto digital e tecnologia para
            transformar ideias em experiências memoráveis.
          </p>

          <MagneticButton className="inline-flex">
            <Link
              href="/jornada"
              data-cursor="Abrir"
              className="mt-12 flex items-center gap-4 uppercase tracking-[0.15em] text-sm text-white/70"
            >
              Conhecer minha jornada
              <span className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center">
                <ArrowUpRight size={16} />
              </span>
            </Link>
          </MagneticButton>
        </div>

        <div className="flex justify-center">
          <div className="relative">
            <div className="relative w-[360px] h-[460px] rounded-[28px] overflow-hidden border border-white/10">
              <Image
                src="/about-photo.jpeg"
                alt="Maria"
                fill
                className="object-cover grayscale rounded-[28px]"
              />
            </div>

            <div className="absolute -bottom-6 -right-6 w-24 h-24 border border-[#2A5A48] rounded-full" />
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
