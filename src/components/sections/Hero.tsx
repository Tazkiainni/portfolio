"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { personalInfo } from "@/data/portfolio";

export const Hero = () => {
  // Smooth scroll helper
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="min-h-screen flex flex-col justify-center relative pt-20 pb-10 overflow-hidden">
      {/* Background blur elements */}
      <div className="absolute top-20 -left-20 w-72 h-72 bg-secondary/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 -right-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left: Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-lg font-medium text-primary mb-4 flex items-center">
            <span className="w-8 h-[2px] bg-primary mr-4"></span>
            Halo, saya
          </h2>

          {/* Nama - diambil dari src/data/portfolio.ts */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 leading-tight">
            {personalInfo.name}
          </h1>

          {/* Role */}
          <p className="text-xl md:text-2xl font-medium text-secondary mb-6">
            {personalInfo.role}
          </p>

          {/* Tagline */}
          <p className="text-foreground/60 mb-10 max-w-lg leading-relaxed">
            {personalInfo.tagline}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            {/* Tombol "Lihat Portfolio" → scroll ke section Portfolio */}
            <button
              onClick={() => scrollTo("#portfolio")}
              className="px-8 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:bg-secondary hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 cursor-pointer"
            >
              Lihat Portfolio
            </button>

            {/* Tombol "Tentang Saya" → scroll ke section About Me */}
            <button
              onClick={() => scrollTo("#about")}
              className="px-8 py-3 rounded-full bg-transparent border border-border text-foreground font-medium hover:border-primary hover:text-primary transition-all duration-300 cursor-pointer"
            >
              Tentang Saya
            </button>
          </div>
        </motion.div>

        {/* Right: Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative hidden lg:flex justify-center"
        >
          {/*
           * FOTO PROFIL
           * ─────────────────────────────────────────────────────
           * Simpan foto kamu di: public/images/profile.jpg
           * Atau ubah nama file di src/data/portfolio.ts
           * di bagian: profileImage: "/images/profile.jpg"
           * ─────────────────────────────────────────────────────
           */}
          <div className="relative w-72 h-[420px] md:w-[340px] md:h-[480px] rounded-[3rem] overflow-hidden glass border-4 border-white/40 dark:border-white/10 shadow-2xl">
            <Image
              src={personalInfo.profileImage}
              alt={`Foto profil ${personalInfo.name}`}
              fill
              style={{ objectFit: "cover", objectPosition: "top" }}
              priority
              onError={(e) => {
                // Jika foto tidak ditemukan, tampilkan placeholder
                const target = e.target as HTMLImageElement;
                target.style.display = "none";
              }}
            />
            {/* Fallback jika foto belum ada */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/30 flex items-center justify-center text-primary/40 text-center p-8 text-sm">
              <span>
                Letakkan foto kamu di<br />
                <code className="text-xs bg-primary/10 px-2 py-1 rounded mt-1 block">
                  public/images/profile.jpg
                </code>
              </span>
            </div>
          </div>

          {/* Floating badge: Game Dev */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            className="absolute top-16 -left-10 glass px-5 py-3 rounded-2xl shadow-lg border border-white/20 flex items-center gap-3"
          >
            <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center text-secondary text-lg">
              🎮
            </div>
            <span className="font-semibold text-sm">Game Dev</span>
          </motion.div>

          {/* Floating badge: Design */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-28 -right-10 glass px-5 py-3 rounded-2xl shadow-lg border border-white/20 flex items-center gap-3"
          >
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-lg">
              🎨
            </div>
            <span className="font-semibold text-sm">Creative</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
