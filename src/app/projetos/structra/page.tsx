import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "../../../components/layout/Header";
import Footer from "../../../components/layout/Footer";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import FadeIn from "../../../components/animations/FadeIn";
import MagneticButton from "../../../components/animations/MagneticButton";
import Reveal from "../../../components/animations/Reveal";
import { projects } from "../../../data/projects";

const project = projects.find((item) => item.slug === "structra")!;

export const metadata: Metadata = {
  title: "Structra — Produto digital e sistema | Maria Espigiorin",
  description: "Plataforma de produtividade e gestão de rotina com agenda, tarefas, recorrência e análise de tempo.",
};

const projectInfo = [
  ["Tipo", "Produto Digital"],
  ["Atuação", "Product Design · UI/UX · Full Stack"],
  ["Frontend", "React · TypeScript · Tailwind CSS"],
  ["Backend", "Node.js · Express · TypeScript"],
  ["Database", "PostgreSQL"],
  ["Ano", "2026"],
];

const fragmentedTools = [
  ["Google Agenda", "Compromissos"],
  ["Notion", "Planejamento"],
  ["Aplicativos de tarefas", "Atividades"],
  ["Alarmes", "Lembretes"],
  ["Planilhas", "Controle de rotina"],
];

const pillars = [
  {
    title: "Agenda",
    text: "Visualizações diária, semanal e mensal dos compromissos e blocos de tempo.",
    example: ["08:00 — Trabalho", "13:00 — Faculdade", "18:00 — Projeto pessoal", "20:00 — Academia"],
  },
  {
    title: "Rotinas",
    text: "Atividades recorrentes responsáveis por formar a estrutura semanal do usuário.",
    example: ["Inglês · Segunda, quarta e sexta · 19:00 — 20:00", "Academia · Terça e quinta · 18:00 — 19:30"],
    note: "O sistema transforma regras de recorrência em atividades distribuídas automaticamente na agenda.",
  },
  {
    title: "Tarefas",
    text: "Atividades pontuais com prazo, prioridade, projeto e responsável.",
    example: ["Finalizar apresentação", "Prazo: 16 de julho", "Projeto: Portfólio", "Prioridade: Alta"],
    note: "As tarefas podem ser vinculadas a blocos de horário: Fazer apresentação · Quarta-feira · 14:00 — 16:00.",
  },
  {
    title: "Áreas",
    text: "Cada atividade pertence a um contexto da vida do usuário.",
    example: ["Trabalho — 42%", "Faculdade — 25%", "Projetos — 18%", "Saúde — 10%", "Pessoal — 5%"],
    note: "Essa estrutura permite transformar uma agenda em uma ferramenta de leitura e análise de rotina.",
  },
];

const techAreas: [string, string[]][] = [
  ["Frontend", ["React", "TypeScript", "Tailwind CSS"]],
  ["Backend", ["Node.js", "Express", "TypeScript"]],
  ["Database", ["PostgreSQL"]],
  ["Architecture", ["REST API", "JWT Authentication", "Role-based Access"]],
];

const modules: [string, string[]][] = [
  ["Authentication", ["Cadastro", "Login", "JWT", "Refresh Token", "Recuperação de senha"]],
  ["Users", ["Perfil", "Preferências", "Timezone", "Configuração da semana"]],
  ["Spaces", ["Espaços pessoais", "Espaços compartilhados", "Membros", "Permissões"]],
  ["Activities", ["Criação de atividade", "Horário inicial", "Horário final", "Recorrência", "Categoria", "Responsável"]],
  ["Tasks", ["Prioridade", "Deadline", "Status", "Responsável", "Projeto"]],
  ["Calendar", ["Visualização diária", "Visualização semanal", "Visualização mensal", "Detecção de conflitos de horários"]],
  ["Analytics", ["Tempo por área", "Taxa de conclusão", "Distribuição semanal", "Structure Score"]],
];

const entities = [
  "users",
  "spaces",
  "space_members",
  "areas",
  "activities",
  "activity_recurrences",
  "tasks",
  "projects",
  "task_assignees",
  "tags",
  "task_tags",
];

export default function StructraPage() {
  return (
    <>
      <Header />

      <main data-theme="light" className="bg-[#F6F3ED] text-[#171717]">
        <section data-theme="light" className="px-5 pb-20 pt-32 sm:px-6 md:px-8 md:pb-28 md:pt-40">
          <div className="mx-auto max-w-[1500px]">
            <Link
              href="/#projetos"
              data-cursor="Voltar"
              className="mb-12 inline-flex items-center gap-3 font-body text-xs font-bold uppercase tracking-[0.18em] text-black/45 md:mb-16"
            >
              <ArrowLeft size={16} />
              Voltar para projetos
            </Link>

            <p className="font-body mb-8 text-xs font-bold uppercase tracking-[0.35em] text-[#264D3E]">
              Full Stack · Product Design
            </p>

            <h1 className="font-clash max-w-6xl text-[38px] font-medium leading-[1] tracking-[-0.04em] min-[390px]:text-[42px] sm:text-5xl md:text-8xl md:leading-[0.92] md:tracking-[-0.05em]">
              <Reveal>Structra</Reveal>
              <Reveal delay={0.08}>Build your structure.</Reveal>
              <Reveal delay={0.16}>Master your focus.</Reveal>
            </h1>

            <div className="mt-10 grid gap-8 lg:mt-12 lg:grid-cols-[0.78fr_1fr]">
              <FadeIn className="space-y-6 font-body text-base leading-relaxed text-black/60 md:text-lg">
                <p>
                  A Structra é uma plataforma de produtividade e gerenciamento de rotina criada para transformar tarefas e compromissos dispersos em uma estrutura pessoal clara.
                </p>
                <p>
                  O sistema centraliza agenda, atividades recorrentes, tarefas e análise de tempo em uma única experiência digital.
                </p>
              </FadeIn>

              <div className="grid grid-cols-1 gap-6 font-body text-sm min-[430px]:grid-cols-2">
                {projectInfo.map(([label, value]) => (
                  <div key={label}>
                    <p className="text-black/35">{label}</p>
                    <p className="mt-2">{value}</p>
                  </div>
                ))}
              </div>
            </div>

            <FadeIn
              data-cursor="Projeto"
              className="mt-12 h-[340px] overflow-hidden rounded-[28px] bg-white/50 sm:h-[480px] md:mt-20 md:h-[760px] md:rounded-[40px]"
            >
              <Image
                src={project.cover}
                alt="Dashboard da Structra"
                width={1600}
                height={1000}
                sizes="(max-width: 768px) 100vw, 1500px"
                className="h-full w-full object-cover"
                priority
              />
            </FadeIn>
          </div>
        </section>

        <section data-theme="light" className="px-5 py-20 sm:px-6 md:px-8 md:py-28">
          <div className="mx-auto grid max-w-[1500px] gap-16 lg:grid-cols-[0.7fr_1fr]">
            <FadeIn>
              <p className="font-body mb-6 text-xs font-bold uppercase tracking-[0.3em] text-[#264D3E]">
                O problema
              </p>
              <h2 className="font-clash text-4xl font-medium leading-[1] tracking-[-0.04em] sm:text-5xl">
                <Reveal>Organização fragmentada cria rotinas fragmentadas.</Reveal>
              </h2>
            </FadeIn>

            <FadeIn className="space-y-6 font-body text-base leading-relaxed text-black/60 md:text-lg">
              <p>
                Hoje, muitas pessoas dividem sua organização entre diferentes ferramentas. Calendários armazenam compromissos, aplicativos de tarefas controlam atividades, documentos concentram planejamento e alarmes funcionam como lembretes.
              </p>
              <p>
                Separadamente, cada ferramenta resolve uma necessidade. O problema aparece quando o usuário precisa compreender a própria rotina como um sistema.
              </p>
            </FadeIn>
          </div>

          <div className="mx-auto mt-12 grid max-w-[1500px] gap-4 md:mt-16 md:grid-cols-5">
            {fragmentedTools.map(([tool, role], index) => (
              <FadeIn
                key={tool}
                delay={index * 0.05}
                className="rounded-[24px] border border-black/10 bg-white/40 p-5 md:rounded-[28px]"
              >
                <p className="font-body text-xs font-bold uppercase tracking-[0.18em] text-black/35">
                  {tool}
                </p>
                <p className="font-clash mt-6 text-2xl font-medium tracking-[-0.04em]">
                  {role}
                </p>
              </FadeIn>
            ))}
          </div>

          <FadeIn className="mx-auto mt-8 max-w-[1500px] rounded-[28px] bg-[#264D3E] p-6 text-white sm:p-10 md:rounded-[36px]">
            <p className="font-clash max-w-4xl text-3xl font-medium leading-[1] tracking-[-0.04em] sm:text-5xl">
              Como transformar compromissos e tarefas dispersos em uma estrutura de rotina clara e visual?
            </p>
          </FadeIn>
        </section>

        <section data-theme="dark" className="bg-[#050B09] px-5 py-20 text-white sm:px-6 md:px-8 md:py-28">
          <div className="mx-auto grid max-w-[1500px] gap-16 lg:grid-cols-[0.7fr_1fr]">
            <FadeIn>
              <p className="font-body mb-6 text-xs font-bold uppercase tracking-[0.3em] text-white/35">
                Conceito
              </p>
              <h2 className="font-clash text-4xl font-medium leading-[1] tracking-[-0.04em] sm:text-5xl md:text-7xl">
                <Reveal>Não apenas organizar tarefas.</Reveal>
                <Reveal delay={0.08}>Estruturar a rotina.</Reveal>
              </h2>
            </FadeIn>

            <FadeIn className="space-y-6 font-body text-base leading-relaxed text-white/60 md:text-lg">
              <p>
                A Structra trabalha com a ideia de estrutura de rotina. O usuário organiza não apenas o que precisa fazer, mas quando, com qual frequência, em qual contexto e para qual área da vida aquela atividade pertence.
              </p>
              <p>
                O objetivo é permitir uma leitura mais ampla da semana e da forma como o tempo está sendo distribuído.
              </p>
            </FadeIn>
          </div>
        </section>

        <section data-theme="light" className="px-5 py-20 sm:px-6 md:px-8 md:py-28">
          <div className="mx-auto max-w-[1500px]">
            <p className="font-body mb-6 text-xs font-bold uppercase tracking-[0.3em] text-[#264D3E]">
              Produto
            </p>
            <h2 className="font-clash max-w-4xl text-4xl font-medium leading-[1] tracking-[-0.04em] sm:text-5xl md:text-7xl">
              <Reveal>Uma estrutura construída em quatro pilares.</Reveal>
            </h2>

            <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2">
              {pillars.map((item, index) => (
                <FadeIn
                  key={item.title}
                  delay={index * 0.07}
                  className="rounded-[24px] border border-black/10 bg-white/40 p-5 sm:p-8 md:rounded-[32px]"
                >
                  <p className="font-body text-xs font-bold uppercase tracking-[0.2em] text-black/40">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="font-clash mt-8 text-3xl font-medium">
                    {item.title}
                  </h3>
                  <p className="font-body mt-4 leading-relaxed text-black/55">
                    {item.text}
                  </p>
                  <div className="mt-8 grid gap-2 font-body text-sm text-black/55">
                    {item.example.map((line) => (
                      <span key={line} className="rounded-full bg-white/70 px-4 py-2">
                        {line}
                      </span>
                    ))}
                  </div>
                  {item.note && (
                    <p className="font-body mt-6 text-sm leading-relaxed text-black/45">
                      {item.note}
                    </p>
                  )}
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        <section data-theme="dark" className="bg-[#06241C] px-5 py-20 text-white sm:px-6 md:px-8 md:py-28">
          <div className="mx-auto max-w-[1500px]">
            <p className="font-body mb-6 text-xs font-bold uppercase tracking-[0.3em] text-white/35">
              Spaces
            </p>
            <h2 className="font-clash max-w-4xl text-4xl font-medium leading-[1] tracking-[-0.04em] sm:text-5xl md:text-7xl">
              <Reveal>Do espaço pessoal à colaboração.</Reveal>
            </h2>

            <div className="mt-12 grid gap-6 md:mt-16 lg:grid-cols-2">
              <FadeIn className="rounded-[24px] border border-white/10 bg-white/[0.03] p-6 sm:p-8 md:rounded-[32px]">
                <p className="font-body text-xs font-bold uppercase tracking-[0.24em] text-white/35">
                  Personal Space
                </p>
                <div className="mt-8 flex flex-wrap gap-3 font-body text-sm text-white/70">
                  {["rotina", "estudos", "projetos pessoais", "agenda", "tarefas"].map((item) => (
                    <span key={item} className="rounded-full border border-white/10 px-4 py-2">
                      {item}
                    </span>
                  ))}
                </div>
              </FadeIn>

              <FadeIn delay={0.08} className="rounded-[24px] border border-white/10 bg-white/[0.03] p-6 sm:p-8 md:rounded-[32px]">
                <p className="font-body text-xs font-bold uppercase tracking-[0.24em] text-white/35">
                  Shared Space
                </p>
                <h3 className="font-clash mt-8 text-3xl font-medium">
                  Structra Design Team
                </h3>
                <p className="font-body mt-4 text-sm leading-relaxed text-white/50">
                  Espaços compartilhados para pequenos grupos e equipes. A arquitetura do produto prevê projetos, tarefas, calendário, responsáveis e prazos.
                </p>
                <div className="mt-8 grid gap-3 font-body text-sm text-white/65">
                  <span>Maria · Diogo · Sarah</span>
                  <span>Criar página de checkout · Tropdan E-commerce · Maria · 18 JUL</span>
                  <span>TO DO → IN PROGRESS → REVIEW → DONE</span>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        <section data-theme="light" className="px-5 py-20 sm:px-6 md:px-8 md:py-28">
          <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-[1fr_0.8fr] lg:gap-16">
            <FadeIn className="overflow-hidden rounded-[28px] bg-white/50 md:rounded-[36px]">
              <Image
                src="/projects/structra.png"
                alt="Dashboard da Structra"
                width={1400}
                height={900}
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </FadeIn>

            <FadeIn delay={0.1}>
              <p className="font-body mb-6 text-xs font-bold uppercase tracking-[0.3em] text-[#264D3E]">
                Dashboard
              </p>
              <h2 className="font-clash text-4xl font-medium leading-[1] tracking-[-0.04em] sm:text-5xl">
                <Reveal>Uma visão da rotina antes de começar o dia.</Reveal>
              </h2>

              <div className="mt-10 space-y-6 font-body text-sm text-black/60">
                <div>
                  <p className="font-bold uppercase tracking-[0.18em] text-black">Good morning, Maria.</p>
                  <p className="mt-2">Here&apos;s your structure for today.</p>
                </div>
                <div>
                  <p className="font-bold uppercase tracking-[0.18em] text-black/45">Today</p>
                  <p className="mt-2">09:00 Design Review · 11:30 Tropdan Content · 14:00 Study React · 18:00 Workout</p>
                </div>
                <div>
                  <p className="font-bold uppercase tracking-[0.18em] text-black/45">Your focus</p>
                  <p className="mt-2">3 priority tasks: Finalizar interface dashboard, Revisar documentação API, Criar componentes de calendário.</p>
                </div>
                <div>
                  <p className="font-bold uppercase tracking-[0.18em] text-black/45">Week structure</p>
                  <p className="mt-2">Development — 32% · Design — 28% · Study — 22% · Personal — 18%</p>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        <section data-theme="dark" className="bg-[#050B09] px-5 py-20 text-white sm:px-6 md:px-8 md:py-28">
          <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-[0.8fr_1fr] lg:gap-16">
            <FadeIn>
              <p className="font-body mb-6 text-xs font-bold uppercase tracking-[0.3em] text-white/35">
                Product Logic
              </p>
              <h2 className="font-clash text-4xl font-medium leading-[1] tracking-[-0.04em] sm:text-5xl md:text-7xl">
                <Reveal>Transformando rotina em informação.</Reveal>
              </h2>
              <p className="font-body mt-8 max-w-xl text-base leading-relaxed text-white/55">
                O Structure Score é um conceito de análise da organização semanal. O valor pode ser calculado utilizando regras internas do sistema, sem depender obrigatoriamente de inteligência artificial.
              </p>
            </FadeIn>

            <FadeIn delay={0.1} className="rounded-[28px] border border-white/10 bg-white/[0.03] p-6 sm:p-10 md:rounded-[36px]">
              <p className="font-body text-xs font-bold uppercase tracking-[0.24em] text-white/35">
                Structure Score
              </p>
              <div className="mt-6 flex items-end gap-5">
                <span className="font-clash text-8xl font-medium leading-none">82</span>
                <span className="pb-3 font-body text-white/55">Balanced week</span>
              </div>
              <div className="mt-10 grid gap-4 font-body text-sm text-white/65 sm:grid-cols-2">
                {["Focus time — 12h 30min", "Meetings — 6h", "Personal — 8h", "Unplanned time — 14h"].map((item) => (
                  <span key={item} className="rounded-full border border-white/10 px-4 py-3">
                    {item}
                  </span>
                ))}
              </div>
              <p className="font-body mt-8 text-sm leading-relaxed text-white/45">
                Possíveis critérios: tarefas concluídas, concentração de atividades, conflitos de horários, tempo não planejado, distribuição entre áreas e consistência das rotinas. Essa lógica demonstra regras de negócio no back-end e pensamento de produto.
              </p>
            </FadeIn>
          </div>
        </section>

        <section data-theme="dark" className="bg-[#030807] px-5 py-20 text-white sm:px-6 md:px-8 md:py-28">
          <div className="mx-auto max-w-[1500px]">
            <p className="font-body mb-6 text-xs font-bold uppercase tracking-[0.3em] text-white/35">
              Technology
            </p>
            <h2 className="font-clash max-w-4xl text-4xl font-medium leading-[1] tracking-[-0.04em] sm:text-5xl md:text-7xl">
              <Reveal>Da interface à lógica do sistema.</Reveal>
            </h2>

            <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2 xl:grid-cols-4">
              {techAreas.map(([area, items], index) => (
                <FadeIn
                  key={area}
                  delay={index * 0.06}
                  className="rounded-[24px] border border-white/10 bg-white/[0.03] p-6 md:rounded-[32px]"
                >
                  <p className="font-body text-xs font-bold uppercase tracking-[0.24em] text-white/35">
                    {area}
                  </p>
                  <div className="mt-8 grid gap-3 font-body text-sm text-white/65">
                    {items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        <section data-theme="light" className="px-5 py-20 sm:px-6 md:px-8 md:py-28">
          <div className="mx-auto max-w-[1500px]">
            <p className="font-body mb-6 text-xs font-bold uppercase tracking-[0.3em] text-[#264D3E]">
              Arquitetura planejada do produto
            </p>
            <h2 className="font-clash max-w-4xl text-4xl font-medium leading-[1] tracking-[-0.04em] sm:text-5xl md:text-7xl">
              <Reveal>Arquitetura pensada como produto real.</Reveal>
            </h2>

            <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2 xl:grid-cols-3">
              {modules.map(([module, items], index) => (
                <FadeIn
                  key={module}
                  delay={index * 0.05}
                  className="rounded-[24px] border border-black/10 bg-white/40 p-5 sm:p-8 md:rounded-[32px]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-body text-sm font-bold uppercase tracking-[0.18em]">
                      {module}
                    </h3>
                    <span className="rounded-full bg-[#264D3E]/10 px-3 py-1 font-body text-[10px] font-bold uppercase tracking-[0.14em] text-[#264D3E]">
                      Planejado
                    </span>
                  </div>
                  <ul className="mt-6 space-y-2 font-body text-sm text-black/55">
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        <section data-theme="light" className="px-5 pb-24 sm:px-6 md:px-8 md:pb-32">
          <div className="mx-auto max-w-[1500px] rounded-[28px] bg-[#264D3E] p-6 text-white sm:p-12 md:rounded-[48px] lg:p-20">
            <p className="font-body mb-6 text-xs font-bold uppercase tracking-[0.3em] text-white/45">
              Banco de dados
            </p>
            <h2 className="font-clash max-w-4xl text-4xl font-medium leading-[1] tracking-[-0.04em] sm:text-5xl md:text-7xl">
              <Reveal>Dados estruturando a experiência.</Reveal>
            </h2>
            <p className="font-body mt-8 max-w-2xl text-base leading-relaxed text-white/65">
              A modelagem foi pensada para permitir organização individual, colaboração e análise da distribuição do tempo.
            </p>

            <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_0.8fr]">
              <div className="flex flex-wrap gap-3">
                {entities.map((entity) => (
                  <span key={entity} className="rounded-full border border-white/20 px-4 py-2 font-body text-sm text-white/75">
                    {entity}
                  </span>
                ))}
              </div>

              <div className="grid gap-4 font-body text-sm font-bold uppercase tracking-[0.16em] text-white/75 sm:grid-cols-2">
                <div className="rounded-[24px] border border-white/15 p-5">
                  USER ↓ SPACE ↓ PROJECT ↓ TASK
                </div>
                <div className="rounded-[24px] border border-white/15 p-5">
                  USER ↓ ACTIVITY ↓ AREA
                </div>
              </div>
            </div>

            <MagneticButton className="inline-flex">
              <Link
                href="/#projetos"
                data-cursor="Ver case"
                className="mt-12 inline-flex items-center gap-4 font-body text-xs font-bold uppercase tracking-[0.18em] text-white/75"
              >
                Ver outros projetos
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20">
                  <ArrowUpRight size={16} />
                </span>
              </Link>
            </MagneticButton>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
