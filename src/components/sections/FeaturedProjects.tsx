"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Website Portfolio Personal",
    desc: "Desain dan pengembangan website portofolio sederhana dan responsif.",
    category: "Web Design",
    image: "[Gambar Project 1]",
  },
  {
    title: "Aplikasi Manajemen Belajar",
    desc: "Desain aplikasi untuk membantu pelajar mengatur jadwal dan tugas.",
    category: "Mobile App Design",
    image: "[Gambar Project 2]",
  },
  {
    title: "Landing Page Futuristik",
    desc: "Desain landing page bertema teknologi masa depan dengan nuansa minimalis.",
    category: "UI/UX Design",
    image: "[Gambar Project 3]",
  },
];

export const FeaturedProjects = () => {
  return (
    <section id="projects" className="py-20 bg-primary/5">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Karya Pilihan</h2>
            <div className="w-20 h-1 bg-secondary rounded-full"></div>
          </motion.div>
          
          <motion.a
            href="#"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="hidden md:flex items-center gap-2 text-sm font-medium text-foreground/70 hover:text-primary transition-colors border border-border px-5 py-2 rounded-full glass"
          >
            Lihat Semua <ArrowUpRight size={16} />
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="group glass rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-60 bg-muted overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/30 flex items-center justify-center text-primary/50 text-sm p-4 text-center group-hover:scale-105 transition-transform duration-500">
                  {project.image} <br/> (Ganti dengan mockup gambar project)
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-sm text-foreground/70 mb-6 line-clamp-2">{project.desc}</p>
                <div className="text-xs font-semibold text-secondary tracking-wider uppercase">
                  {project.category}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="mt-8 flex justify-center md:hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
           <a href="#" className="flex items-center gap-2 text-sm font-medium text-foreground/70 hover:text-primary transition-colors border border-border px-6 py-3 rounded-full glass">
            Lihat Semua <ArrowUpRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};
