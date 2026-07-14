const projects = [
  {
    number: "01",
    title: "Farbenblind",
    type: "Branding · Produto · Direção de Arte",
    description:
      "Identidade visual para uma cervejaria artesanal com estética premium, regional e memorável.",
  },
  {
    number: "02",
    title: "Tropdan",
    type: "Website · E-commerce · Social Media",
    description:
      "Projeto real de presença digital para uma marca de alimentos derivados da banana.",
  },
  {
    number: "03",
    title: "Seishin Dojo",
    type: "Branding · Website · Aplicativo",
    description:
      "Sistema visual e digital para um dojo contemporâneo inspirado nos valores do Karate-Do.",
  },
];

export default function FeaturedProjects() {
  return (
    <section id="projetos" className="bg-[#07110E] px-5 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-12 flex items-end justify-between md:mb-14">
          <div>
            <p className="mb-5 text-xs uppercase tracking-[0.3em] text-white/40">
              Projetos em destaque
            </p>

            <h2 className="max-w-3xl text-4xl font-semibold leading-none sm:text-5xl md:text-7xl">
              Soluções que geram valor e{" "}
              <span className="italic text-white/70">transformam.</span>
            </h2>
          </div>

          <a
            data-cursor="Abrir"
            className="hidden rounded-full border border-white/15 px-5 py-3 text-sm md:block"
          >
            Ver todos os projetos
          </a>
        </div>

        <div className="space-y-5">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group grid gap-6 rounded-[24px] border border-white/10 bg-white/[0.03] p-5 transition hover:bg-[#264D3E] sm:p-8 md:grid-cols-[80px_1fr_1.2fr_70px] md:rounded-[28px]"
            >
              <span className="text-sm text-white/35">{project.number}</span>

              <div>
                <h3 className="text-3xl font-semibold sm:text-4xl">{project.title}</h3>
                <p className="mt-3 text-sm text-white/45">{project.type}</p>
              </div>

              <p className="max-w-xl text-base leading-relaxed text-white/55 md:text-lg">
                {project.description}
              </p>

              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/15">
                →
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
