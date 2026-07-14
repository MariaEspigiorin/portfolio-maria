"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

export default function OrbitLogoMini() {
  const [renderFullOrbit, setRenderFullOrbit] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const orbitQuery = window.matchMedia(
      "(min-width: 1280px) and (prefers-reduced-motion: no-preference)",
    );
    const updateOrbit = () => setRenderFullOrbit(orbitQuery.matches);

    updateOrbit();
    orbitQuery.addEventListener("change", updateOrbit);

    return () => {
      orbitQuery.removeEventListener("change", updateOrbit);
    };
  }, []);

  if (!renderFullOrbit) {
    return (
      <div className="relative mx-auto flex min-h-[260px] w-full max-w-[320px] items-center justify-center overflow-hidden [mask-image:radial-gradient(ellipse_at_center,black_58%,rgba(0,0,0,0.86)_76%,transparent_100%)] xl:hidden">
        <div className="absolute h-[210px] w-[210px] rounded-full bg-[#264D3E]/20 blur-2xl" />
        <motion.div
          className="absolute h-[220px] w-[220px] rounded-full border border-white/[0.07]"
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute h-[140px] w-[270px] rotate-[-16deg] rounded-[50%] border border-white/[0.08]"
          animate={prefersReducedMotion ? undefined : { rotate: -360 }}
          transition={{ duration: 65, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="relative z-10"
          animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image
            src="/logo-maria.png"
            alt="Logo Maria Espigiorin"
            width={170}
            height={170}
            sizes="170px"
            loading="lazy"
            className="h-[170px] w-[170px] drop-shadow-[0_20px_40px_rgba(38,77,62,0.35)]"
          />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative hidden min-h-[460px] items-center justify-center overflow-hidden xl:flex">
      <div className="absolute h-[360px] w-[360px] rounded-full bg-[#264D3E]/20 blur-[80px]" />
      <div className="absolute h-[260px] w-[260px] rounded-full bg-[#4F7D95]/10 blur-[60px]" />

      <motion.div
        className="absolute h-[400px] w-[400px] rounded-full border border-white/[0.07]"
        animate={{ rotate: 360 }}
        transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        className="absolute h-[260px] w-[520px] rotate-[-16deg] rounded-[50%] border border-white/[0.08]"
        animate={{ rotate: 360 }}
        transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        className="absolute h-[220px] w-[580px] rotate-[10deg] rounded-[50%] border border-white/[0.06]"
        animate={{ rotate: -360 }}
        transition={{ duration: 65, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        className="absolute h-[300px] w-[300px] rounded-full border border-white/[0.04]"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.span
        className="absolute h-3.5 w-3.5 rounded-full bg-[#4F7D95] shadow-[0_0_28px_rgba(79,125,149,0.8)]"
        animate={{
          rotate: 360,
          scale: [1, 1.25, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "210px 20px" }}
      />

      <motion.span
        className="absolute h-2.5 w-2.5 rounded-full bg-white/60 shadow-[0_0_24px_rgba(255,255,255,0.5)]"
        animate={{
          rotate: -360,
          scale: [1, 1.4, 1],
        }}
        transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "-190px -30px" }}
      />

      <motion.span
        className="absolute h-2.5 w-2.5 rounded-full bg-[#7C86FF] shadow-[0_0_28px_rgba(124,134,255,0.8)]"
        animate={{
          rotate: 360,
          scale: [1, 1.6, 1],
        }}
        transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "90px -210px" }}
      />

      <motion.div
        className="absolute h-[420px] w-[420px] rounded-full"
        animate={{ rotate: -360 }}
        transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute left-1/2 top-0 h-1.5 w-1.5 rounded-full bg-white/25" />
        <div className="absolute bottom-12 left-20 h-1 w-1 rounded-full bg-white/15" />
        <div className="absolute right-10 top-48 h-1 w-1 rounded-full bg-white/20" />
      </motion.div>

      <motion.div
        className="relative z-10"
        animate={{
          y: [0, -10, 0],
          rotate: [0, 1, 0],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="absolute inset-0 rounded-full bg-[#264D3E]/20 blur-[45px]" />

        <Image
          src="/logo-maria.png"
          alt="Logo Maria Espigiorin"
          width={170}
          height={170}
          sizes="170px"
          loading="lazy"
          className="relative z-10 drop-shadow-[0_25px_55px_rgba(38,77,62,0.45)]"
        />
      </motion.div>
    </div>
  );
}
