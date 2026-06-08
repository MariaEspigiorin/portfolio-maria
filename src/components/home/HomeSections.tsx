import Image from "next/image";

export default function HomeSections() {
  return (
    <>
      <section className="bg-[#07110E] px-8 py-28 text-white">
        <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="mb-8 text-xs uppercase tracking-[0.3em] text-white/40">
              Último projeto
            </p>

            <h2 className="text-6xl font-semibold">Farbenblind</h2>

            <p className="mt-4 text-white/50">
              Branding, embalagem e direção de arte
            </p>

            <p className="mt-10 max-w-md text-lg leading-relaxed text-white/60">
              Identidade visual para cervejaria artesanal do Vale do Ribeira,
              inspirada na tradição cervejeira europeia e cultura local.
            </p>

            <a
              data-cursor="Ver case"
              className="mt-10 inline-flex rounded-full border border-white/15 px-5 py-3 text-sm"
            >
              Ver case completo ↗
            </a>
          </div>

          <div className="h-[620px] overflow-hidden rounded-[36px]">
            <Image
              src="/projects/farbenblind-1.jpg"
              alt="Farbenblind"
              width={800}
              height={1000}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section id="sobre" className="bg-[#07110E] px-8 py-28 text-white">
        <div className="mx-auto grid max-w-[1500px] items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-8 text-xs uppercase tracking-[0.3em] text-white/40">
              Sobre mim
            </p>

            <h2 className="text-6xl font-semibold leading-none">
              Design com propósito.
              <br />
              <span className="italic text-white/60">Sempre.</span>
            </h2>

            <p className="mt-10 max-w-xl text-lg leading-relaxed text-white/60">
              Sou designer estratégica e desenvolvedora front-end. Atuo criando
              identidades visuais, interfaces e experiências digitais com
              estética, clareza e funcionalidade.
            </p>
          </div>

          <div className="rounded-[36px] border border-white/10 bg-white/[0.03] p-10">
            <ul className="space-y-6 text-xl">
              <li>Branding & Identidade</li>
              <li>Web Design</li>
              <li>UI/UX Design</li>
              <li>Desenvolvimento Front-end</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#0D3A2D] px-8 py-28 text-white">
        <div className="mx-auto max-w-[1500px]">
          <p className="mb-8 text-xs uppercase tracking-[0.3em] text-white/40">
            Serviços
          </p>

          <h2 className="max-w-3xl text-6xl font-semibold leading-none">
            Do conceito ao código.
            <br />
            <span className="italic text-white/60">Soluções completas.</span>
          </h2>

          <div className="mt-16 grid gap-4">
            {[
              "Branding & Identidade",
              "Web Design",
              "UI/UX Design",
              "Desenvolvimento Front-end",
            ].map((item) => (
              <div
                key={item}
                className="rounded-[28px] border border-white/15 p-8 text-2xl"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
