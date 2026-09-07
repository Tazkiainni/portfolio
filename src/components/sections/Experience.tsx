"use client";

import React from "react";
import { motion } from "framer-motion";
import { experiences } from "@/data/portfolio";

export const Experience = () => {
  return (
    <section id="experience" className="py-20 relative bg-primary/5">
      <div className="container mx-auto px-6">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Experience</h2>
          <div className="w-20 h-1 bg-secondary mx-auto rounded-full"></div>
          <p className="text-foreground/60 mt-4 max-w-md mx-auto text-sm">
            Kegiatan dan pengalaman yang saya ikuti selama masa sekolah.
          </p>
        </motion.div>

        {/* Timeline */}
        {/*
         * DATA EXPERIENCE diambil dari src/data/portfolio.ts
         * Edit bagian "experiences" di file tersebut untuk mengubah pengalaman
         */}
        <div className="max-w-3xl mx-auto">
          <div className="relative border-l-2 border-primary/20 ml-6 md:ml-8 space-y-10 pb-4">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative pl-10 md:pl-12"
              >
                {/* Timeline dot with emoji */}
                <div className="absolute -left-[22px] top-0 w-10 h-10 rounded-full glass border-2 border-primary/30 flex items-center justify-center text-lg shadow-sm">
                  {exp.emoji}
                </div>

                {/* Content Card */}
                <div className="glass p-6 rounded-2xl hover:-translate-y-1 transition-transform duration-300">
                  {/* Period */}
                  <span className="text-xs font-bold text-secondary tracking-wider uppercase">
                    {exp.period}
                  </span>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-foreground mt-1 mb-1">
                    {exp.title}
                  </h3>

                  {/* Organization */}
                  <p className="text-sm font-medium text-foreground/60 mb-3">
                    {exp.organization}
                  </p>

                  {/* Description */}
                  <p className="text-sm text-foreground/60 leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
