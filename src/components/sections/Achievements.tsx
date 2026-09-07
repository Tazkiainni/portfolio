"use client";

import React from "react";
import { motion } from "framer-motion";
import { achievements } from "@/data/portfolio";

export const Achievements = () => {
  return (
    <section id="achievements" className="py-20 relative">
      <div className="container mx-auto px-6">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Achievements</h2>
          <div className="w-20 h-1 bg-secondary mx-auto rounded-full"></div>
          <p className="text-foreground/60 mt-4 max-w-md mx-auto text-sm">
            Pencapaian dan hal-hal yang saya raih selama belajar dan berkegiatan.
          </p>
        </motion.div>

        {/* Achievements Grid */}
        {/*
         * DATA ACHIEVEMENTS diambil dari src/data/portfolio.ts
         * Edit bagian "achievements" di file tersebut untuk menambah/menghapus pencapaian
         */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -8 }}
              className="glass p-7 rounded-3xl text-center group cursor-default"
            >
              {/* Emoji icon */}
              <div className="text-5xl mb-4 transition-transform duration-300 group-hover:scale-110">
                {achievement.emoji}
              </div>

              {/* Year */}
              {achievement.year && (
                <span className="text-xs font-bold text-secondary tracking-wider uppercase mb-2 block">
                  {achievement.year}
                </span>
              )}

              {/* Title */}
              <h3 className="font-bold text-lg text-foreground mb-3 group-hover:text-primary transition-colors">
                {achievement.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-foreground/60 leading-relaxed">
                {achievement.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
