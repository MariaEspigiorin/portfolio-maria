import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";

const privacySections = [
  {
    title: "Dados coletados",
    text: "Ao enviar uma mensagem pelo formulário de contato, podemos coletar nome, e-mail, telefone/WhatsApp, tipo de projeto e a mensagem enviada. Esses dados são fornecidos diretamente por você.",
  },
  {
    title: "Como os dados são usados",
    text: "As informações são utilizadas para responder ao contato, entender a necessidade do projeto, elaborar propostas, manter histórico de atendimento e cumprir obrigações legais quando necessário.",
  },
  {
    title: "Compartilhamento",
    text: "Os dados não são vendidos. Eles podem ser processados por ferramentas necessárias para o funcionamento do site e envio de e-mails, como serviços de hospedagem, formulário e entrega de mensagens.",
  },
  {
    title: "Armazenamento e segurança",
    text: "As mensagens podem ficar armazenadas no e-mail de contato e em sistemas usados para atendimento. São adotadas medidas razoáveis para proteger as informações contra acesso indevido.",
  },
  {
    title: "Seus direitos",
    text: "Você pode solicitar acesso, correção, atualização ou exclusão dos seus dados pessoais, além de tirar dúvidas sobre o uso das informações enviadas pelo site.",
  },
];

const termsSections = [
  {
    title: "Uso do site",
    text: "O conteúdo deste portfólio tem finalidade informativa e apresenta projetos, serviços e formas de contato. Ao navegar pelo site, você concorda em utilizá-lo de forma lícita e respeitosa.",
  },
  {
    title: "Propriedade intelectual",
    text: "Textos, imagens, marcas, layouts, estudos de caso e demais materiais exibidos no site pertencem a Maria Espigiorin ou aos respectivos titulares e não devem ser copiados sem autorização.",
  },
  {
    title: "Contato e propostas",
    text: "O envio de uma mensagem pelo formulário não cria obrigação de contratação. Orçamentos, prazos, escopo e condições comerciais são definidos em comunicação posterior entre as partes.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Header />

      <main data-theme="light" className="bg-[#F6F3ED] text-[#171717]">
        <section className="relative overflow-hidden px-5 pb-18 pt-32 sm:px-6 md:px-8 md:pb-24 md:pt-40">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.045)_1px,transparent_1px)] bg-[size:120px_120px]" />

          <div className="relative mx-auto max-w-[1500px]">
            <Link
              href="/"
              className="mb-12 inline-flex items-center gap-3 font-body text-xs font-bold uppercase tracking-[0.18em] text-black/45 transition hover:text-[#264D3E] md:mb-16"
            >
              <ArrowLeft size={16} />
              Voltar para home
            </Link>

            <p className="font-body mb-8 text-xs font-bold uppercase tracking-[0.35em] text-[#264D3E]">
              Privacidade e Termos
            </p>

            <h1 className="font-clash max-w-6xl text-[38px] font-medium leading-[1] tracking-[-0.04em] min-[390px]:text-[42px] sm:text-5xl md:text-8xl md:leading-[0.92] md:tracking-[-0.05em]">
              Como seus dados de contato são tratados neste site.
            </h1>

            <p className="font-body mt-8 max-w-3xl text-base leading-relaxed text-black/55 md:mt-10 md:text-lg">
              Esta página explica, de forma clara, quais informações podem ser
              coletadas quando você entra em contato pelo portfólio e como elas
              são usadas para responder mensagens e avaliar novos projetos.
            </p>
          </div>
        </section>

        <section className="px-5 py-16 sm:px-6 md:px-8 md:py-24">
          <div className="mx-auto grid max-w-[1500px] gap-6 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
            <div>
              <p className="font-body text-xs font-bold uppercase tracking-[0.3em] text-[#264D3E]">
                Política de Privacidade
              </p>
              <p className="font-body mt-5 max-w-sm text-sm leading-relaxed text-black/50">
                Última atualização: 02 de setembro de 2026.
              </p>
            </div>

            <div className="grid gap-4">
              {privacySections.map((section) => (
                <article
                  key={section.title}
                  className="rounded-[28px] border border-black/10 bg-white/40 p-5 sm:p-8 md:rounded-[36px]"
                >
                  <h2 className="font-clash text-3xl font-medium tracking-[-0.04em] md:text-4xl">
                    {section.title}
                  </h2>
                  <p className="font-body mt-5 max-w-3xl text-base leading-relaxed text-black/55">
                    {section.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="termos" className="px-5 py-16 sm:px-6 md:px-8 md:py-24">
          <div className="mx-auto grid max-w-[1500px] gap-6 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
            <div>
              <p className="font-body text-xs font-bold uppercase tracking-[0.3em] text-[#264D3E]">
                Termos de Uso
              </p>
            </div>

            <div className="grid gap-4">
              {termsSections.map((section) => (
                <article
                  key={section.title}
                  className="rounded-[28px] border border-black/10 bg-white/40 p-5 sm:p-8 md:rounded-[36px]"
                >
                  <h2 className="font-clash text-3xl font-medium tracking-[-0.04em] md:text-4xl">
                    {section.title}
                  </h2>
                  <p className="font-body mt-5 max-w-3xl text-base leading-relaxed text-black/55">
                    {section.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 pb-24 sm:px-6 md:px-8 md:pb-32">
          <div
            data-theme="dark"
            className="mx-auto max-w-[1500px] rounded-[28px] bg-[#050B09] p-6 text-white sm:p-10 md:rounded-[48px] lg:p-16"
          >
            <p className="font-body mb-6 text-xs font-bold uppercase tracking-[0.3em] text-white/35">
              Dúvidas sobre seus dados
            </p>

            <h2 className="font-clash max-w-4xl text-4xl font-medium leading-[1] tracking-[-0.04em] sm:text-5xl md:text-6xl">
              Para solicitar alteração ou remoção de informações, entre em contato.
            </h2>

            <a
              href="mailto:maria.espigiorin@gmail.com"
              className="mt-10 inline-flex items-center gap-4 font-body text-xs font-bold uppercase tracking-[0.18em] text-white/70 transition hover:text-[#5C7B68]"
            >
              <Mail size={16} />
              maria.espigiorin@gmail.com
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
