import { ArrowUpRight } from "lucide-react";

export default function Newsletter() {
  return (
    <section className="bg-[#F6F3ED] py-28 px-8">
      <div className="max-w-[1500px] mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="inline-flex px-4 py-2 rounded-full border border-black/10 text-[11px] uppercase tracking-[0.25em] text-black/40">
            Newsletter
          </span>

          <h2 className="font-clash text-[64px] leading-[0.95] mt-8 text-[#151515]">
            Insights de design,
            <br />
            tecnologia e negócios.
          </h2>

          <p className="mt-6 text-black/55 max-w-xl">
            Conteúdo direto ao ponto, uma vez por semana.
          </p>

          <div className="mt-10 flex items-center border border-black/10 rounded-full overflow-hidden max-w-xl bg-white">
            <input
              type="email"
              placeholder="Seu melhor e-mail"
              className="flex-1 px-8 py-5 bg-transparent outline-none"
            />

            <button
              data-cursor="Abrir"
              className="mr-2 w-12 h-12 rounded-full bg-[#1F4D3D] text-white flex items-center justify-center"
            >
              <ArrowUpRight size={18} />
            </button>
          </div>

          <p className="mt-4 text-sm text-black/40">Sem spam. Pode confiar.</p>
        </div>

        <div className="flex justify-center">
          <div className="relative w-[340px] h-[250px]">
            <div className="absolute bottom-0 w-full h-[170px] bg-[#D7E4D8] rounded-b-[32px]" />

            <div className="absolute left-1/2 top-10 -translate-x-1/2 w-[220px] h-[130px] rounded-2xl bg-white shadow-xl" />

            <div className="absolute left-1/2 top-20 -translate-x-1/2 w-14 h-14 rounded-full bg-[#F6F3ED] border border-black/10 flex items-center justify-center">
              ✉
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
