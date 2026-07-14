"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const clientLogos = [
  { name: "TROPDAN", src: "/clients/TROPDAN.png" },
  { name: "COLAPSO", src: "/clients/COLAPSO.png" },
  { name: "GSC", src: "/clients/GCS.png" },
  { name: "GOSTEICOMPREI", src: "/clients/GOSTEICOMPREI.png" },
  { name: "GALERA", src: "/clients/GALERA.png" },
  { name: "BONSAI", src: "/clients/BONSAI.png" },
  { name: "DUUHORSE", src: "/clients/DuuHorse.png" },
  { name: "CSR", src: "/clients/CSR.png" },
];

export default function ClientsMarquee() {
  const renderLogos = (group: string) =>
    clientLogos.map((logo) => (
      <div
        key={`${group}-${logo.name}`}
        className="flex h-[52px] w-[82px] shrink-0 items-center justify-center md:h-[70px] md:w-[112px]"
      >
        <Image
          src={logo.src}
          alt={logo.name}
          width={100}
          height={100}
          sizes="(max-width: 768px) 82px, 112px"
          className="h-[46px] w-auto object-contain opacity-100 transition-transform duration-300 hover:scale-[1.04] md:h-[62px]"
        />
      </div>
    ));

  return (
    <div className="w-full max-w-[680px] overflow-hidden md:max-w-[900px] lg:max-w-[980px]">
      <motion.div
        className="flex w-max items-center"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 42,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        <div className="flex items-center gap-10 pr-10 md:gap-14 md:pr-14">
          {renderLogos("first")}
        </div>
        <div className="flex items-center gap-10 pr-10 md:gap-14 md:pr-14">
          {renderLogos("second")}
        </div>
      </motion.div>
    </div>
  );
}
