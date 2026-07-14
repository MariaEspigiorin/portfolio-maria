"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

export default function OrbitLogo() {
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
      <div className="relative mx-auto flex min-h-[300px] w-full max-w-[320px] items-center justify-center sm:min-h-[360px] sm:max-w-[380px] xl:hidden">
        <div
          className="absolute left-1/2 top-1/2 flex h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 items-center justify-center overflow-hidden sm:h-[450px] sm:w-[450px]"
          style={{
            maskImage:
              "radial-gradient(ellipse at center, black 0%, black 48%, rgba(0,0,0,0.85) 66%, transparent 94%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black 0%, black 48%, rgba(0,0,0,0.85) 66%, transparent 94%)",
          }}
        >
          <div className="absolute h-[300px] w-[300px] rounded-full bg-[#264D3E]/8 blur-[70px] sm:h-[360px] sm:w-[360px]" />

          <motion.div
            className="absolute h-[250px] w-[250px] rounded-full border border-black/[0.08] sm:h-[300px] sm:w-[300px]"
            animate={prefersReducedMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
          />

          <motion.div
            className="absolute h-[160px] w-[290px] rotate-[-14deg] rounded-[50%] border border-black/[0.08] sm:h-[190px] sm:w-[340px]"
            animate={prefersReducedMotion ? undefined : { rotate: -360 }}
            transition={{ duration: 65, repeat: Infinity, ease: "linear" }}
          />

          <motion.span
            className="absolute h-2.5 w-2.5 rounded-full bg-[#4F7D95] shadow-[0_0_18px_rgba(79,125,149,0.55)]"
            animate={
              prefersReducedMotion
                ? undefined
                : { rotate: 360, scale: [1, 1.2, 1] }
            }
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "120px 24px" }}
          />
        </div>

        <motion.div
          className="relative z-10"
          animate={prefersReducedMotion ? undefined : { y: [0, -8, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image
            src="/logo-maria.png"
            alt="Logo Maria Espigiorin"
            width={250}
            height={250}
            sizes="(max-width: 640px) 220px, 250px"
            priority
            className="h-[220px] w-[220px] drop-shadow-[0_22px_38px_rgba(38,77,62,0.2)] sm:h-[250px] sm:w-[250px]"
          />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative hidden min-h-[620px] items-center justify-center overflow-visible xl:flex">
      <div
        className="absolute left-1/2 top-1/2 flex h-[920px] w-[1040px] -translate-x-1/2 -translate-y-1/2 items-center justify-center overflow-hidden"
        style={{
          maskImage:
            "radial-gradient(ellipse at center, black 0%, black 50%, rgba(0,0,0,0.86) 68%, transparent 94%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 0%, black 50%, rgba(0,0,0,0.86) 68%, transparent 94%)",
        }}
      >
        <div className="absolute h-[820px] w-[820px] rounded-full bg-[#264D3E]/8 blur-[170px]" />
        <div className="absolute h-[620px] w-[620px] rounded-full bg-[#4F7D95]/7 blur-[140px]" />

        <motion.div
          className="absolute h-[560px] w-[560px] rounded-full border border-black/[0.08]"
          animate={{ rotate: 360 }}
          transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
        />

        <motion.div
          className="absolute h-[390px] w-[660px] rotate-[-16deg] rounded-[50%] border border-black/[0.09]"
          animate={{ rotate: 360 }}
          transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
        />

        <motion.div
          className="absolute h-[300px] w-[720px] rotate-[10deg] rounded-[50%] border border-black/[0.07]"
          animate={{ rotate: -360 }}
          transition={{ duration: 65, repeat: Infinity, ease: "linear" }}
        />

        <motion.div
          className="absolute h-[460px] w-[460px] rounded-full border border-black/[0.04]"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.span
          className="absolute h-4 w-4 rounded-full bg-[#4F7D95] shadow-[0_0_28px_rgba(79,125,149,0.8)]"
          animate={{
            rotate: 360,
            scale: [1, 1.25, 1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "260px 40px" }}
        />

        <motion.span
          className="absolute h-3 w-3 rounded-full bg-[#264D3E] shadow-[0_0_24px_rgba(38,77,62,0.7)]"
          animate={{
            rotate: -360,
            scale: [1, 1.4, 1],
          }}
          transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "-230px -40px" }}
        />

        <motion.span
          className="absolute h-2.5 w-2.5 rounded-full bg-[#7C86FF] shadow-[0_0_28px_rgba(124,134,255,0.8)]"
          animate={{
            rotate: 360,
            scale: [1, 1.6, 1],
          }}
          transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "120px -260px" }}
        />

        <motion.div
          className="absolute h-[520px] w-[520px] rounded-full"
          animate={{ rotate: -360 }}
          transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
        >
          <div className="absolute left-1/2 top-0 h-1.5 w-1.5 rounded-full bg-black/20" />
          <div className="absolute bottom-12 left-20 h-1 w-1 rounded-full bg-black/15" />
          <div className="absolute right-10 top-48 h-1 w-1 rounded-full bg-black/20" />
        </motion.div>
      </div>

      <motion.div
        className="relative z-10 rounded-[48px]"
        animate={{
          y: [0, -14, 0],
          rotate: [0, 1.2, 0],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="absolute inset-0 rounded-full bg-[#264D3E]/15 blur-[55px]" />

        <Image
          src="/logo-maria.png"
          alt="Logo Maria Espigiorin"
          width={470}
          height={470}
          sizes="470px"
          priority
          className="relative z-10 drop-shadow-[0_35px_70px_rgba(38,77,62,0.25)]"
        />
      </motion.div>
    </div>
  );
}
