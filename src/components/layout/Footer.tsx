import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import FadeIn from "../animations/FadeIn";
import MagneticButton from "../animations/MagneticButton";

const footerNavigation = [
  { label: "Projetos", href: "/#projetos" },
  { label: "Sobre mim", href: "/#sobre" },
  { label: "Serviços", href: "/servicos" },
  { label: "Jornada", href: "/jornada" },
  { label: "Contato", href: "/#contato" },
];

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mariaespigiorin/",
  },
  {
    label: "Behance",
    href: "https://www.behance.net/marialespigio",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/malu_espigiorin/",
  },
  {
    label: "GitHub",
    href: "https://github.com/MariaEspigiorin",
  },
  {
    label: "Email",
    href: "mailto:maria.espigiorin@gmail.com",
  },
];

export default function Footer() {
  return (
    <footer data-theme="dark" className="bg-[#050B09] px-5 text-white sm:px-6 md:px-8">
      <FadeIn className="mx-auto max-w-[1500px]">
        <div className="grid gap-12 border-b border-white/10 py-14 md:grid-cols-2 md:gap-14 md:py-16 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
          <div>
            <div className="mb-8 flex items-center gap-3">
              <Image
                src="/logo-maria-branca.png"
                alt="Maria Espigiorin"
                width={46}
                height={46}
                sizes="46px"
                loading="lazy"
              />

              <div>
                <p className="font-clash text-lg font-semibold uppercase tracking-[0.05em]">
                  Maria Espigiorin
                </p>
                <p className="font-body mt-1 text-xs text-white/40">
                  Design & Tecnologia
                </p>
              </div>
            </div>

            <p className="font-body max-w-xs text-sm leading-relaxed text-white/45">
              Design estratégico, experiências digitais e código com propósito.
            </p>
          </div>

          <div>
            <p className="font-body mb-5 text-xs font-bold uppercase tracking-[0.22em] text-white/35">
              Navegação
            </p>

            <ul className="font-body space-y-3 text-sm text-white/55">
              {footerNavigation.map((item) => (
                <li key={item.label}>
                  <MagneticButton className="inline-flex">
                    <Link
                      href={item.href}
                      data-cursor="Abrir"
                      className="transition hover:text-[#5C7B68]"
                    >
                      {item.label}
                    </Link>
                  </MagneticButton>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-body mb-5 text-xs font-bold uppercase tracking-[0.22em] text-white/35">
              Redes
            </p>

            <ul className="font-body space-y-3 text-sm text-white/55">
              {socialLinks.map((item) => (
                <li key={item.label}>
                  <MagneticButton className="inline-flex">
                    <a
                      href={item.href}
                      data-cursor={item.label === "Email" ? "Contato" : "Visitar"}
                      target={item.label === "Email" ? undefined : "_blank"}
                      rel={
                        item.label === "Email" ? undefined : "noopener noreferrer"
                      }
                      className="transition hover:text-[#5C7B68]"
                    >
                      {item.label}
                    </a>
                  </MagneticButton>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-body mb-5 text-xs font-bold uppercase tracking-[0.22em] text-white/35">
              Contato
            </p>

            <MagneticButton className="inline-flex">
              <a
                href="mailto:maria.espigiorin@gmail.com"
                data-cursor="Contato"
                className="font-body text-sm text-white/55 transition hover:text-[#5C7B68]"
              >
                maria.espigiorin@gmail.com
              </a>
            </MagneticButton>

            <p className="font-body mt-2 text-sm text-white/55">
              Curitiba, Paraná — Brasil
            </p>

            <MagneticButton className="mt-8 inline-flex">
              <a
                href="mailto:maria.espigiorin@gmail.com"
                data-cursor="Contato"
                className="inline-flex items-center gap-4 font-body text-xs font-bold uppercase tracking-[0.18em] text-white/70 transition hover:text-[#5C7B68]"
              >
                Vamos conversar
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15">
                  <ArrowUpRight size={16} />
                </span>
              </a>
            </MagneticButton>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 py-6 font-body text-xs text-white/35">
          <p>© 2026 Maria Espigiorin. Todos os direitos reservados.</p>

          <div className="flex flex-wrap gap-5 sm:gap-8">
            <Link
              href="/privacidade"
              data-cursor="Abrir"
              className="transition hover:text-[#5C7B68]"
            >
              Privacidade
            </Link>
            <Link
              href="/privacidade#termos"
              data-cursor="Abrir"
              className="transition hover:text-[#5C7B68]"
            >
              Termos
            </Link>
          </div>
        </div>
      </FadeIn>
    </footer>
  );
}
