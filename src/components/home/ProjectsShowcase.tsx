"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { editorialCases } from "../../data/editorialCases";
import { projectFilters, projects, type Project } from "../../data/projects";
import FadeIn from "../animations/FadeIn";
import MagneticButton from "../animations/MagneticButton";
import Reveal from "../animations/Reveal";

const projectTransition = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
  transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
} as const;

const availableProjects: Project[] = [
  ...projects,
  ...editorialCases
    .filter((study) => study.status === "published" && study.media.length > 0)
    .map((study) => ({
      id: study.slug,
      slug: study.slug,
      title: study.title,
      category: study.category,
      type: study.areas.join(" · "),
      image: study.media[0].src,
      cover: study.media[0].src,
      gallery: study.media.map((asset) => asset.src),
      description: study.introduction,
      areas: study.areas,
    })),
];

export default function ProjectsShowcase() {
  const [selectedFilter, setSelectedFilter] = useState<(typeof projectFilters)[number]>("All Projects");
  const [activeIndex, setActiveIndex] = useState(0);
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(1);
  const [slideDirection, setSlideDirection] = useState(1);
  const featuredCarouselRef = useRef<HTMLDivElement>(null);
  const filteredProjects = useMemo(
    () => selectedFilter === "All Projects"
      ? availableProjects
      : availableProjects.filter((project) => project.areas.includes(selectedFilter)),
    [selectedFilter],
  );
  const latest = filteredProjects[activeIndex];
  const currentProjectNumber = String(activeIndex + 1).padStart(2, "0");
  const totalProjects = String(filteredProjects.length).padStart(2, "0");
  const currentFeaturedNumber = String(featuredIndex + 1).padStart(2, "0");

  useEffect(() => {
    const carousel = featuredCarouselRef.current;

    if (!carousel) {
      return;
    }

    const gap = 24;
    const cardMinWidth = 280;

    const updateVisibleCount = () => {
      const containerWidth = carousel.getBoundingClientRect().width;
      const nextVisibleCount = Math.min(
        filteredProjects.length,
        Math.max(
          1,
          Math.floor((containerWidth + gap) / (cardMinWidth + gap)),
        ),
      );

      setVisibleCount(nextVisibleCount);
    };

    updateVisibleCount();

    const observer = new ResizeObserver(updateVisibleCount);
    observer.observe(carousel);

    return () => {
      observer.disconnect();
    };
  }, [filteredProjects.length]);

  const visibleProjects = useMemo(
    () =>
      Array.from({ length: Math.min(visibleCount, filteredProjects.length) }, (_, index) => {
        const projectIndex = (featuredIndex + index) % filteredProjects.length;
        return filteredProjects[projectIndex];
      }),
    [featuredIndex, filteredProjects, visibleCount],
  );

  function selectFilter(filter: (typeof projectFilters)[number]) {
    setSelectedFilter(filter);
    setActiveIndex(0);
    setFeaturedIndex(0);
    setSlideDirection(1);
  }

  function showPreviousProject() {
    setActiveIndex((currentIndex) =>
      currentIndex === 0 ? filteredProjects.length - 1 : currentIndex - 1,
    );
  }

  function showNextProject() {
    setActiveIndex((currentIndex) =>
      currentIndex === filteredProjects.length - 1 ? 0 : currentIndex + 1,
    );
  }

  function showPreviousFeaturedProjects() {
    setSlideDirection(-1);
    setFeaturedIndex((currentIndex) =>
      currentIndex === 0 ? filteredProjects.length - 1 : currentIndex - 1,
    );
  }

  function showNextFeaturedProjects() {
    setSlideDirection(1);
    setFeaturedIndex((currentIndex) =>
      currentIndex === filteredProjects.length - 1 ? 0 : currentIndex + 1,
    );
  }

  return (
    <section id="projetos" data-theme="dark" className="bg-[#050B09] text-white">
      <div className="mx-auto max-w-[1500px] px-5 py-20 sm:px-6 md:px-8 md:py-28">
        <div role="group" aria-label="Filtrar projetos por área" className="mb-12 flex flex-wrap gap-x-6 gap-y-3 border-b border-white/15 pb-6 font-body text-xs font-bold uppercase tracking-[0.12em] md:mb-16">
          {projectFilters.map((filter) => (
            <button
              key={filter}
              type="button"
              aria-pressed={selectedFilter === filter}
              onClick={() => selectFilter(filter)}
              className={`rounded-sm pb-2 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${selectedFilter === filter ? "border-b border-white text-white" : "text-white/45 hover:text-white"}`}
            >
              {filter}
            </button>
          ))}
        </div>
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

          <div className="hidden items-center gap-4 font-body text-sm text-white/55 md:flex">
            <span>{currentFeaturedNumber}</span>
            <span className="h-px w-12 bg-white/25" />
            <span>{totalProjects}</span>

            <div className="ml-4 flex gap-3">
              <button
                type="button"
                aria-label="Projetos anteriores"
                data-cursor="Abrir"
                onClick={showPreviousFeaturedProjects}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 transition hover:bg-white hover:text-black"
              >
                <ChevronLeft size={16} />
              </button>

              <button
                type="button"
                aria-label="Próximos projetos"
                data-cursor="Abrir"
                onClick={showNextFeaturedProjects}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 transition hover:bg-white hover:text-black"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="mb-8 flex items-center gap-4 font-body text-sm text-white/55 md:hidden">
          <span>{currentFeaturedNumber}</span>
          <span className="h-px w-12 bg-white/25" />
          <span>{totalProjects}</span>

          <div className="ml-2 flex gap-3">
            <button
              type="button"
              aria-label="Projetos anteriores"
              data-cursor="Abrir"
              onClick={showPreviousFeaturedProjects}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 transition hover:bg-white hover:text-black"
            >
              <ChevronLeft size={16} />
            </button>

            <button
              type="button"
              aria-label="Próximos projetos"
              data-cursor="Abrir"
              onClick={showNextFeaturedProjects}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 transition hover:bg-white hover:text-black"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        <div ref={featuredCarouselRef} className="overflow-hidden">
          <motion.div
            key={`${featuredIndex}-${visibleCount}`}
            className="grid gap-6"
            style={{
              gridTemplateColumns: `repeat(${visibleCount}, minmax(0, 1fr))`,
            }}
            initial={{ x: slideDirection * 36, opacity: 0.94 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
          >
          {visibleProjects.map((project, index) => (
            <FadeIn
              key={project.id}
              delay={index * 0.08}
              className="min-w-0"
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
          </motion.div>
        </div>
      </div>
    </section>
  );
}
