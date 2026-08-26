"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const clientLogos = [
  {
    name: "Tropdan",
    src: "/clients/logos/Tropdan.png",
    className: "h-11 md:h-14",
  },
  { name: "Tenri", src: "/clients/logos/Tenri.png", className: "h-10 md:h-12" },
  {
    name: "DuuHorse",
    src: "/clients/logos/DuuHorse.png",
    className: "h-11 md:h-14",
  },
  {
    name: "Supermercados Galera",
    src: "/clients/logos/MercadoGalera.png",
    className: "h-11 md:h-14",
  },
  {
    name: "Supermercados Bonsai",
    src: "/clients/logos/MercadoBonsai.png",
    className: "h-11 md:h-14",
  },
  {
    name: "Comprei Gostei",
    src: "/clients/logos/GosteiComprei.png",
    className: "h-11 md:h-14",
  },
  {
    name: "GSC Moda Masculina",
    src: "/clients/logos/GSC.png",
    className: "h-10 md:h-12",
  },
  {
    name: "CSR Seguranca",
    src: "/clients/logos/CSR.png",
    className: "h-11 md:h-14",
  },
  {
    name: "Adega Familia Galera",
    src: "/clients/logos/AdegaGalera.png",
    className: "h-11 md:h-14",
  },
  {
    name: "Farbenblind",
    src: "/clients/logos/Farbenblind.png",
    className: "h-11 md:h-14",
  },
  { name: "Cugler", src: "/clients/logos/Cugler.png", className: "h-10 md:h-12" },
  {
    name: "Menile Energia Solar",
    src: "/clients/logos/Menile.png",
    className: "h-11 md:h-14",
  },
];

export default function ClientsMarquee() {
  const shouldReduceMotion = useReducedMotion();

  const renderLogos = (group: string) =>
    clientLogos.map((logo) => (
      <div
        key={`${group}-${logo.name}`}
        className="flex h-14 w-[88px] shrink-0 select-none items-center justify-center [-webkit-user-drag:none] [-webkit-user-select:none] md:h-16 md:w-[116px]"
      >
        <Image
          src={logo.src}
          alt={logo.name}
          width={100}
          height={100}
          sizes="(max-width: 768px) 88px, 116px"
          draggable={false}
          className={`${logo.className} w-auto max-w-full select-none object-contain opacity-60 grayscale [-webkit-user-drag:none] [-webkit-user-select:none]`}
        />
      </div>
    ));

  if (shouldReduceMotion) {
    return (
      <div className="w-full max-w-[680px] overflow-hidden md:max-w-[900px] lg:max-w-[980px]">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 md:gap-x-11">
          {renderLogos("static")}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[680px] overflow-hidden md:max-w-[900px] lg:max-w-[980px]">
      <motion.div
        className="flex w-max select-none items-center [-webkit-user-drag:none] [-webkit-user-select:none]"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 58,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        <div className="flex items-center gap-8 pr-8 md:gap-11 md:pr-11">
          {renderLogos("first")}
        </div>
        <div
          aria-hidden="true"
          className="flex items-center gap-8 pr-8 md:gap-11 md:pr-11"
        >
          {renderLogos("second")}
        </div>
      </motion.div>
    </div>
  );
}
