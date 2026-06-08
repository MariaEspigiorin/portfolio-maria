"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function OrbitLogo() {
  return (
    <div className="relative flex min-h-[620px] items-center justify-center overflow-visible">
      <div className="absolute h-[720px] w-[720px] rounded-full bg-[#264D3E]/10 blur-[140px]" />
      <div className="absolute h-[520px] w-[520px] rounded-full bg-[#4F7D95]/8 blur-[120px]" />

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
          priority
          className="relative z-10 drop-shadow-[0_35px_70px_rgba(38,77,62,0.25)]"
        />
      </motion.div>
    </div>
  );
}
