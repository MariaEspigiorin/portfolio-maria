import { ArrowUpRight } from "lucide-react";

export default function Newsletter() {
  return (
    <section className="bg-[#F6F3ED] px-5 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-[1500px] items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <span className="inline-flex rounded-full border border-black/10 px-4 py-2 text-[11px] uppercase tracking-[0.25em] text-black/40">
            Newsletter
          </span>

          <h2 className="font-clash mt-8 text-[42px] leading-[1] text-[#151515] sm:text-[54px] md:text-[64px] md:leading-[0.95]">
            Insights de design,
            <br />
            tecnologia e negócios.
          </h2>

          <p className="mt-6 max-w-xl text-black/55">
            Conteúdo direto ao ponto, uma vez por semana.
          </p>

          <div className="mt-10 flex max-w-xl flex-col overflow-hidden rounded-[28px] border border-black/10 bg-white sm:flex-row sm:items-center sm:rounded-full">
            <input
              type="email"
              placeholder="Seu melhor e-mail"
              className="flex-1 bg-transparent px-6 py-5 outline-none sm:px-8"
            />

            <button
              data-cursor="Abrir"
              className="mb-2 ml-2 flex h-12 w-12 items-center justify-center rounded-full bg-[#1F4D3D] text-white sm:mb-0 sm:ml-0 sm:mr-2"
            >
              <ArrowUpRight size={18} />
            </button>
          </div>

          <p className="mt-4 text-sm text-black/40">Sem spam. Pode confiar.</p>
        </div>

        <div className="flex justify-center">
          <div className="relative h-[250px] w-full max-w-[340px]">
            <div className="absolute bottom-0 h-[170px] w-full rounded-b-[32px] bg-[#D7E4D8]" />

            <div className="absolute left-1/2 top-10 h-[130px] w-[220px] -translate-x-1/2 rounded-2xl bg-white shadow-xl" />

            <div className="absolute left-1/2 top-20 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full border border-black/10 bg-[#F6F3ED]">
              ✉
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
