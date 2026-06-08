"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import MagneticButton from "../animations/MagneticButton";
import { cn } from "../../lib/utils";

type Theme = "light" | "dark";

function useHeaderTheme() {
  const [theme, setTheme] = useState<Theme>("light");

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

  return theme;
}

export default function Header() {
  const headerDark = useHeaderTheme() === "dark";

  return (
    <header
      className={cn(
        "fixed left-0 top-0 z-50 w-full px-8 py-7 transition-[background-color,color,border-color] duration-[400ms] ease-out",
        headerDark ? "text-white" : "text-[#171717]",
      )}
    >
      <div className="mx-auto grid max-w-[1500px] grid-cols-[auto_1fr] items-center gap-10">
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
              priority
            />

            <div className="leading-none">
              <p className="font-clash text-lg font-semibold uppercase tracking-[0.05em]">
                Maria Espigiorin
              </p>
              <p
                className={cn(
                  " font-body text-xs transition-colors duration-[400ms] ease-out",
                  headerDark ? "text-white/55" : "text-black/45",
                )}
              >
                Design & Tecnologia
              </p>
            </div>
          </Link>
        </MagneticButton>

        <div className="flex items-center justify-end gap-14">
          <nav className="hidden items-center gap-12 font-body text-xs font-bold uppercase tracking-[0.18em] md:flex">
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

          <MagneticButton className="inline-flex">
            <Link
              href="/#contato"
              data-cursor="Contato"
              className={cn(
                "group flex items-center gap-3 rounded-full border px-6 py-4 font-body text-xs font-bold uppercase tracking-[0.14em] backdrop-blur-xl transition-[background-color,color,border-color] duration-[400ms] ease-out",
                headerDark
                  ? "border-white/25 bg-transparent text-white"
                  : "border-black/15 bg-[#F6F3ED]/80 text-[#171717]",
              )}
            >
              Entrar em contato
              <span
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full transition-[background-color,color,border-color] duration-[400ms] ease-out",
                  headerDark
                    ? "border border-white/25 bg-transparent text-white"
                    : "bg-[#264D3E] text-white",
                )}
              >
                <ArrowUpRight size={15} />
              </span>
            </Link>
          </MagneticButton>
        </div>
      </div>
    </header>
  );
}
