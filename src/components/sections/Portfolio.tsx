"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { projects } from "@/data/portfolio";

export const Portfolio = () => {
  return (
    <section id="portfolio" className="py-20">
      <div className="container mx-auto px-6">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Portfolio</h2>
          <div className="w-20 h-1 bg-secondary mx-auto rounded-full"></div>
          <p className="text-foreground/60 mt-4 max-w-md mx-auto text-sm">
            Kumpulan project dan karya yang pernah saya buat selama belajar.
          </p>
        </motion.div>

        {/* Projects Grid */}
        {/*
         * DATA PROJECT diambil dari src/data/portfolio.ts
         * Edit bagian "projects" di file tersebut untuk menambah/menghapus project
         */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group glass rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-300"
            >
              {/* Project Image */}
              <div className="relative h-56 bg-muted overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  style={{ objectFit: "cover" }}
                  className="group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = "none";
                  }}
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Category badge */}
                <div className="absolute top-4 left-4">
                  <span className="text-xs font-semibold text-white bg-primary/80 backdrop-blur-sm px-3 py-1 rounded-full">
                    {project.category}
                  </span>
                </div>

                {/* Fallback placeholder */}
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/30 flex items-center justify-center -z-10">
                  <span className="text-5xl opacity-30">🎮</span>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <h3 className="font-bold text-xl text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-foreground/70 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Tools */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="text-xs font-medium text-secondary bg-secondary/10 px-3 py-1 rounded-full"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                {/*
                 * Tombol "View Project" hanya muncul jika hasLink: true
                 * di src/data/portfolio.ts
                 * Ubah hasLink: false → hasLink: true dan isi link-nya
                 */}
                {project.hasLink && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-secondary transition-colors"
                  >
                    View Project <ExternalLink size={14} />
                  </a>
                )}

                {!project.hasLink && (
                  <span className="text-xs text-foreground/40 italic">
                    Link project belum tersedia
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
