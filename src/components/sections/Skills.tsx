"use client";

import React from "react";
import { motion } from "framer-motion";
import { skills } from "@/data/portfolio";

export const Skills = () => {
  return (
    <section id="skills" className="py-20 relative bg-primary/5">
      <div className="container mx-auto px-6">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Skills</h2>
          <div className="w-20 h-1 bg-secondary mx-auto rounded-full"></div>
          <p className="text-foreground/60 mt-4 max-w-md mx-auto text-sm">
            Teknologi dan tools yang sedang saya pelajari dan gunakan dalam project.
          </p>
        </motion.div>

        {/* Skills Grid */}
        {/*
         * DATA SKILLS diambil dari src/data/portfolio.ts
         * Edit bagian "skills" di file tersebut untuk mengubah skills
         */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -8 }}
              className="glass p-5 rounded-3xl flex flex-col items-center justify-center text-center group cursor-default"
            >
              {/* Icon */}
              <div className={`text-3xl mb-3 transition-transform duration-300 group-hover:scale-110 ${skill.color}`}>
                {skill.icon}
              </div>

              {/* Name */}
              <h3 className="font-semibold text-foreground mb-1 text-sm">{skill.name}</h3>

              {/* Description */}
              <p className="text-xs text-foreground/50 mb-4 leading-relaxed hidden sm:block">
                {skill.description}
              </p>

              {/* Progress bar */}
              <div className="w-full bg-border rounded-full h-1.5 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.3 + index * 0.08 }}
                  className="bg-primary h-full rounded-full"
                />
              </div>
              <p className="text-xs text-foreground/50 mt-1.5 font-medium">{skill.level}%</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
