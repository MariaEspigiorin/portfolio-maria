"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { projects } from "../../data/projects";
import FadeIn from "../animations/FadeIn";
import MagneticButton from "../animations/MagneticButton";
import Reveal from "../animations/Reveal";

const projectTransition = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
  transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
} as const;

export default function ProjectsShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const latest = projects[activeIndex];
  const currentProjectNumber = String(activeIndex + 1).padStart(2, "0");
  const totalProjects = String(projects.length).padStart(2, "0");

  function showPreviousProject() {
    setActiveIndex((currentIndex) =>
      currentIndex === 0 ? projects.length - 1 : currentIndex - 1,
    );
  }

  function showNextProject() {
    setActiveIndex((currentIndex) =>
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1,
    );
  }

  return (
    <section id="projetos" data-theme="dark" className="bg-[#050B09] text-white">
      <div className="mx-auto max-w-[1500px] px-5 py-20 sm:px-6 md:px-8 md:py-28">
        <div className="mb-20 grid items-center gap-10 md:gap-14 lg:mb-28 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <FadeIn>
              <p className="mb-8 font-body text-xs font-bold uppercase tracking-[0.3em] text-white/35">
                Último projeto
              </p>
            </FadeIn>

            <h2 className="font-clash text-4xl font-medium tracking-[-0.03em] sm:text-5xl md:text-6xl">
              <AnimatePresence mode="wait">
                <motion.span
                  key={latest.slug}
                  className="block"
                  {...projectTransition}
                >
                  {latest.title}
                </motion.span>
              </AnimatePresence>
            </h2>

            <FadeIn delay={0.08}>
              <AnimatePresence mode="wait">
                <motion.p
                  key={`${latest.slug}-type`}
                  className="mt-4 font-body text-sm text-white/50"
                  {...projectTransition}
                >
                  {latest.type}
                </motion.p>
              </AnimatePresence>
            </FadeIn>

            <FadeIn delay={0.14}>
              <AnimatePresence mode="wait">
                <motion.p
                  key={`${latest.slug}-description`}
                  className="mt-10 max-w-md font-body text-base leading-relaxed text-white/55"
                  {...projectTransition}
                >
                  {latest.description}
                </motion.p>
              </AnimatePresence>
            </FadeIn>

            <FadeIn delay={0.2}>
              <MagneticButton className="inline-flex">
                <Link
                  href={`/projetos/${latest.slug}`}
                  data-cursor="Ver case"
                  className="mt-10 inline-flex items-center gap-4 font-body text-sm font-bold uppercase tracking-wide text-white"
                >
                  Ver case completo
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 transition group-hover:rotate-45">
                    <ArrowUpRight size={16} />
                  </span>
                </Link>
              </MagneticButton>
            </FadeIn>

            <div className="mt-14 flex flex-wrap items-center gap-4 font-body text-sm text-white/55 md:mt-24 md:gap-6">
              <AnimatePresence mode="wait">
                <motion.span
                  key={`${latest.slug}-counter`}
                  className="inline-block"
                  {...projectTransition}
                >
                  {currentProjectNumber}
                </motion.span>
              </AnimatePresence>
              <span className="h-px w-16 bg-white/25" />
              <span>{totalProjects}</span>

              <div className="ml-0 flex gap-3 sm:ml-8">
                <button
                  type="button"
                  aria-label="Projeto anterior"
                  data-cursor="Abrir"
                  onClick={showPreviousProject}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 transition hover:bg-white hover:text-black"
                >
                  <ChevronLeft size={16} />
                </button>

                <button
                  type="button"
                  aria-label="Próximo projeto"
                  data-cursor="Abrir"
                  onClick={showNextProject}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 transition hover:bg-white hover:text-black"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>

          <FadeIn delay={0.18}>
            <Link
              href={`/projetos/${latest.slug}`}
              data-cursor="Projeto"
              className="group relative block h-[360px] overflow-hidden rounded-[24px] bg-white/5 sm:h-[460px] md:h-[620px] md:rounded-[28px]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${latest.slug}-image`}
                  className="absolute inset-0"
                  initial={{ opacity: 0, y: 16, scale: 1.02 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Image
                    src={latest.image}
                    alt={latest.title}
                    width={900}
                    height={1100}
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </motion.div>
              </AnimatePresence>
            </Link>
          </FadeIn>
        </div>

        <div className="mb-12 flex items-end justify-between md:mb-14">
          <div>
            <FadeIn>
              <p className="mb-6 font-body text-xs font-bold uppercase tracking-[0.3em] text-white/35">
                Projetos em destaque
              </p>
            </FadeIn>

            <h2 className="font-clash max-w-3xl text-4xl font-medium leading-[1] tracking-[-0.03em] sm:text-5xl md:text-6xl">
              <Reveal>Soluções que geram</Reveal>
              <Reveal delay={0.08}>
                valor e{" "}
                <span className="italic text-white/65">transformam.</span>
              </Reveal>
            </h2>
          </div>

          <MagneticButton className="hidden md:block">
            <Link
              href="/#projetos"
              data-cursor="Abrir"
              className="block rounded-full border border-white/15 px-6 py-4 font-body text-xs font-bold uppercase tracking-wide text-white/70 transition hover:bg-white hover:text-black"
            >
              Ver todos os projetos
            </Link>
          </MagneticButton>
        </div>

        <div className="flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:gap-6 md:overflow-visible md:pb-0 md:snap-none md:grid-cols-2 xl:grid-cols-4">
          {projects.map((project, index) => (
            <FadeIn
              key={project.id}
              delay={index * 0.08}
              className="min-w-[86vw] shrink-0 snap-center md:min-w-0 md:shrink"
            >
              <motion.div
                whileHover={{ y: -10 }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 22,
                }}
                className="h-full"
              >
                <Link
                  href={`/projetos/${project.slug}`}
                  data-cursor="Ver case"
                  className="group block h-full overflow-hidden rounded-[22px] border border-white/10 bg-white/[0.03] transition duration-300 hover:bg-white/[0.06]"
                >
                  <div className="h-[240px] overflow-hidden sm:h-[310px]">
                    <Image
                      src={project.image}
                      alt={project.title}
                      width={600}
                      height={700}
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-6">
                    <span className="inline-flex rounded-full bg-[#264D3E] px-3 py-1 font-body text-[10px] font-bold uppercase tracking-widest text-white/80">
                      {project.category}
                    </span>

                    <h3 className="font-clash mt-5 text-2xl font-medium tracking-[-0.03em] sm:text-3xl">
                      {project.title}
                    </h3>

                    <p className="mt-2 font-body text-xs text-white/40">
                      {project.type}
                    </p>

                    <div className="mt-5 flex items-end justify-between gap-4">
                      <p className="font-body text-sm leading-relaxed text-white/50">
                        {project.description}
                      </p>

                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 transition group-hover:rotate-45 group-hover:bg-white group-hover:text-black">
                        <ArrowUpRight size={14} />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
