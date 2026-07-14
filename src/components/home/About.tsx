import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import FadeIn from "../animations/FadeIn";
import MagneticButton from "../animations/MagneticButton";
import Reveal from "../animations/Reveal";

export default function About() {
  return (
    <section
      id="sobre"
      data-theme="dark"
      className="bg-[#050B09] px-5 py-20 sm:px-6 md:px-8 md:py-32"
    >
      <FadeIn className="mx-auto grid max-w-[1500px] items-center gap-14 lg:grid-cols-2 lg:gap-24">
        <div>
          <span className="text-[11px] uppercase tracking-[0.25em] text-white/40 font-inter">
            Sobre mim
          </span>

          <h2 className="font-clash mt-8 text-[42px] leading-[1] text-white sm:text-[56px] md:text-[68px] md:leading-[0.95]">
            <Reveal>Design com propósito.</Reveal>
            <Reveal delay={0.08}>
              <span className="italic text-white/75">Sempre.</span>
            </Reveal>
          </h2>

          <p className="mt-10 text-white/55 max-w-xl leading-relaxed font-inter">
            Sou designer estratégica e desenvolvedora front-end. Atuo criando
            identidades visuais, interfaces, sites, aplicativos e sistemas
            digitais com estética, clareza e resultado.
          </p>

          <p className="mt-6 text-white/55 max-w-xl leading-relaxed font-inter">
            Trabalho unindo branding, produto digital, front-end e tecnologia
            para transformar ideias em experiências memoráveis.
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

        <div className="flex justify-center lg:justify-center">
          <div className="relative w-[82vw] max-w-[350px] lg:w-[360px] lg:max-w-none">
            <div className="relative h-[430px] w-full overflow-hidden rounded-[24px] border border-white/10 sm:h-[460px] sm:rounded-[28px]">
              <Image
                src="/about-photo.jpeg"
                alt="Maria"
                fill
                sizes="(max-width: 640px) 82vw, 360px"
                loading="lazy"
                className="rounded-[28px] object-cover grayscale"
              />
            </div>

            <div className="absolute -bottom-6 -right-6 hidden h-24 w-24 rounded-full border border-[#2A5A48] lg:block" />
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
