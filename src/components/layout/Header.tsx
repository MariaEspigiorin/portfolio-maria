"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import MagneticButton from "../animations/MagneticButton";
import { cn } from "../../lib/utils";

type Theme = "light" | "dark";

function useHeaderTheme() {
  const [theme, setTheme] = useState<Theme>("light");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;

    const updateTheme = () => {
      frame = 0;

      const probeY = 84;
      const themedElement = document
        .elementsFromPoint(window.innerWidth / 2, probeY)
        .find(
          (element) => element instanceof HTMLElement && element.dataset.theme,
        );

      if (themedElement instanceof HTMLElement) {
        setTheme(themedElement.dataset.theme === "dark" ? "dark" : "light");
      }

      setScrolled(window.scrollY > 20);
    };

    const requestUpdate = () => {
      if (frame) {
        return;
      }

      frame = window.requestAnimationFrame(updateTheme);
    };

    updateTheme();

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
      }

      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, []);

  return { theme, scrolled };
}

export default function Header() {
  const { theme, scrolled } = useHeaderTheme();
  const headerDark = theme === "dark";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const mobileLinks = [
    { label: "Projetos", href: "/#projetos" },
    { label: "Sobre", href: "/#sobre" },
    { label: "Serviços", href: "/#servicos" },
    { label: "Jornada", href: "/jornada" },
    { label: "Contato", href: "/#contato" },
  ];

  return (
    <header
      className={cn(
        "fixed left-0 top-0 z-[100] w-full border-b px-5 py-4 transition-[background-color,color,border-color,box-shadow,backdrop-filter] duration-[400ms] ease-out motion-reduce:transition-none sm:px-6 md:px-8 md:py-7",
        headerDark ? "text-white" : "text-[#171717]",
        !scrolled && "border-transparent bg-transparent shadow-none backdrop-blur-0",
        scrolled &&
          (headerDark
            ? "border-white/10 bg-[#050B09]/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-md backdrop-saturate-125 md:backdrop-blur-lg"
            : "border-black/10 bg-[#F6F3ED]/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] backdrop-blur-md backdrop-saturate-125 md:backdrop-blur-lg"),
      )}
      style={{
        WebkitBackdropFilter: scrolled
          ? "blur(14px) saturate(120%)"
          : undefined,
      }}
    >
      <div className="relative z-10 mx-auto grid max-w-[1500px] grid-cols-[auto_1fr] items-center gap-4 md:gap-10">
        <MagneticButton className="inline-flex">
          <Link
            href="/"
            data-cursor="Abrir"
            className="flex items-center gap-4"
          >
            <Image
              src={headerDark ? "/logo-maria-branca.png" : "/logo-maria.png"}
              alt="Logo Maria Espigiorin"
              width={58}
              height={58}
              sizes="58px"
              className="h-10 w-10 shrink-0 min-[390px]:h-11 min-[390px]:w-11 md:h-[58px] md:w-[58px]"
            />

            <div className="leading-none">
              <p className="font-clash text-[13px] font-semibold uppercase tracking-[0.04em] min-[390px]:text-sm sm:text-lg sm:tracking-[0.05em]">
                Maria Espigiorin
              </p>
              <p
                className={cn(
                  "hidden font-body text-xs transition-colors duration-[400ms] ease-out min-[390px]:block",
                  headerDark ? "text-white/55" : "text-black/45",
                )}
              >
                Design & Tecnologia
              </p>
            </div>
          </Link>
        </MagneticButton>

        <div className="flex items-center justify-end gap-4 lg:gap-14">
          <nav className="hidden items-center gap-12 font-body text-xs font-bold uppercase tracking-[0.18em] lg:flex">
            <MagneticButton className="inline-flex">
              <Link href="/#projetos" data-cursor="Abrir">
                Projetos
              </Link>
            </MagneticButton>
            <MagneticButton className="inline-flex">
              <Link href="/#sobre" data-cursor="Abrir">
                Sobre
              </Link>
            </MagneticButton>
            <MagneticButton className="inline-flex">
              <Link href="/#servicos" data-cursor="Abrir">
                Serviços
              </Link>
            </MagneticButton>
            <MagneticButton className="inline-flex">
              <Link href="/jornada" data-cursor="Abrir">
                Jornada
              </Link>
            </MagneticButton>
          </nav>

          <MagneticButton className="hidden lg:inline-flex">
            <Link
              href="/#contato"
              data-cursor="Contato"
              className={cn(
                "group flex items-center gap-2 rounded-full border px-4 py-3 font-body text-[10px] font-bold uppercase tracking-[0.12em] backdrop-blur-md transition-[background-color,color,border-color] duration-[400ms] ease-out sm:text-xs md:gap-3 md:px-6 md:py-4 md:backdrop-blur-xl",
                headerDark
                  ? "border-white/25 bg-transparent text-white"
                  : "border-black/15 bg-[#F6F3ED]/80 text-[#171717]",
              )}
            >
              Entrar em contato
              <span
                className={cn(
                  "hidden h-8 w-8 items-center justify-center rounded-full transition-[background-color,color,border-color] duration-[400ms] ease-out sm:flex",
                  headerDark
                    ? "border border-white/25 bg-transparent text-white"
                    : "bg-[#264D3E] text-white",
                )}
              >
                <ArrowUpRight size={15} />
              </span>
            </Link>
          </MagneticButton>

          <button
            type="button"
            aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((open) => !open)}
            className={cn(
              "inline-flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-md transition-[background-color,color,border-color] duration-[400ms] ease-out lg:hidden",
              headerDark
                ? "border-white/25 bg-white/5 text-white"
                : "border-black/15 bg-[#F6F3ED]/80 text-[#171717]",
            )}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div
        data-theme={headerDark ? "dark" : "light"}
        className={cn(
          "fixed inset-0 top-0 z-0 flex min-h-dvh flex-col justify-between px-5 pb-8 pt-28 transition duration-300 lg:hidden",
          mobileMenuOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-4 opacity-0",
          headerDark ? "bg-[#050B09] text-white" : "bg-[#F6F3ED] text-[#171717]",
        )}
      >
        <nav className="flex flex-col gap-4">
          {mobileLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                "font-clash border-b py-4 text-[40px] font-medium leading-none tracking-[-0.04em]",
                headerDark ? "border-white/10" : "border-black/10",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/#contato"
          onClick={() => setMobileMenuOpen(false)}
          className={cn(
            "inline-flex items-center justify-center gap-3 rounded-full border px-5 py-4 font-body text-xs font-bold uppercase tracking-[0.16em]",
            headerDark
              ? "border-white/20 text-white"
              : "border-black/15 bg-white/35 text-[#171717]",
          )}
        >
          Entrar em contato
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </header>
  );
}
