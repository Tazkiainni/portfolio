"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { MapPin, GraduationCap, User } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

export const AboutMe = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Tentang Saya</h2>
          <div className="w-20 h-1 bg-secondary mx-auto rounded-full"></div>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-14 items-center">

          {/* Left: Photo */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-5/12"
          >
            {/*
             * FOTO ABOUT ME
             * ─────────────────────────────────────────────────────
             * Foto ini bisa sama dengan foto profil.
             * Ubah di src/data/portfolio.ts → aboutImage
             * ─────────────────────────────────────────────────────
             */}
            <div className="relative rounded-3xl overflow-hidden glass p-2 h-[400px] lg:h-[450px]">
              <div className="relative w-full h-full rounded-2xl overflow-hidden">
                <Image
                  src={personalInfo.aboutImage}
                  alt={`Foto ${personalInfo.name}`}
                  fill
                  style={{ objectFit: "cover", objectPosition: "top" }}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = "none";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10" />
              </div>

              {/* Floating quote card */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="absolute bottom-6 left-6 right-6 glass p-4 rounded-2xl shadow-xl"
              >
                <p className="font-medium text-foreground text-sm italic">
                  &ldquo;Fokus pada proses, percaya pada hasil.&rdquo;
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Info */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full lg:w-7/12"
          >
            {/* About text - diambil dari src/data/portfolio.ts */}
            <p className="text-foreground/70 mb-8 leading-relaxed text-base">
              {personalInfo.about}
            </p>

            {/* Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="glass p-5 rounded-2xl flex items-center gap-4 hover:-translate-y-1 transition-transform duration-300">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <User size={22} />
                </div>
                <div>
                  <p className="text-xs text-foreground/50 mb-1">Nama</p>
                  <p className="font-semibold text-foreground text-sm">{personalInfo.name}</p>
                </div>
              </div>

              <div className="glass p-5 rounded-2xl flex items-center gap-4 hover:-translate-y-1 transition-transform duration-300">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                  <GraduationCap size={22} />
                </div>
                <div>
                  <p className="text-xs text-foreground/50 mb-1">Pendidikan</p>
                  <p className="font-semibold text-foreground text-sm">{personalInfo.education}</p>
                </div>
              </div>

              <div className="glass p-5 rounded-2xl flex items-center gap-4 hover:-translate-y-1 transition-transform duration-300">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <MapPin size={22} />
                </div>
                <div>
                  <p className="text-xs text-foreground/50 mb-1">Lokasi</p>
                  <p className="font-semibold text-foreground text-sm">{personalInfo.location}</p>
                </div>
              </div>
            </div>

            {/* Interests */}
            <div>
              <p className="text-sm font-semibold text-foreground/60 mb-3 uppercase tracking-wider">Minat</p>
              <div className="flex flex-wrap gap-3">
                {personalInfo.interests.map((interest) => (
                  <motion.div
                    key={interest.label}
                    whileHover={{ y: -3 }}
                    className="glass px-4 py-2 rounded-full text-sm font-medium text-foreground/80 flex items-center gap-2 hover:text-primary transition-colors"
                  >
                    <span>{interest.emoji}</span>
                    <span>{interest.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
