"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, CheckCircle } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

const InstagramIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const GithubIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulasi submit - tampilkan feedback berhasil
    // (Tanpa backend, form ini hanya memberikan feedback visual)
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
    }, 4000);
  };

  return (
    <section id="contact" className="py-20 bg-primary/5">
      <div className="container mx-auto px-6">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Contact</h2>
          <div className="w-20 h-1 bg-secondary mx-auto rounded-full"></div>
          <p className="text-foreground/60 mt-4 max-w-md mx-auto text-sm">
            Punya pertanyaan atau ingin berkolaborasi? Hubungi saya!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 max-w-5xl mx-auto">

          {/* Left: Contact Info */}
          {/*
           * INFO KONTAK diambil dari src/data/portfolio.ts
           * Edit bagian email, instagram, github, linkedin di sana
           */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-center"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-primary mb-3">
              Mari Berkolaborasi! 🎉
            </h3>
            <p className="text-foreground/70 mb-8 leading-relaxed">
              Saya terbuka untuk kesempatan baru, project menarik, dan kolaborasi kreatif.
              Jangan ragu untuk menghubungi saya!
            </p>

            <div className="space-y-5">
              {/* Email */}
              {/* ⚠️ GANTI email di src/data/portfolio.ts */}
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 shadow-sm shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs text-foreground/50 mb-0.5">Email</p>
                  <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                    {personalInfo.email}
                  </p>
                </div>
              </a>

              {/* Instagram */}
              {/* ⚠️ GANTI instagram di src/data/portfolio.ts */}
              <a
                href={personalInfo.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 shadow-sm shrink-0">
                  <InstagramIcon size={20} />
                </div>
                <div>
                  <p className="text-xs text-foreground/50 mb-0.5">Instagram</p>
                  <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                    {personalInfo.instagram.replace("https://instagram.com/", "@") || "Instagram"}
                  </p>
                </div>
              </a>

              {/* GitHub */}
              {/* ⚠️ GANTI github di src/data/portfolio.ts */}
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 shadow-sm shrink-0">
                  <GithubIcon size={20} />
                </div>
                <div>
                  <p className="text-xs text-foreground/50 mb-0.5">GitHub</p>
                  <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                    {personalInfo.github.replace("https://github.com/", "") || "GitHub"}
                  </p>
                </div>
              </a>

              {/* LinkedIn */}
              {/* ⚠️ GANTI linkedin di src/data/portfolio.ts */}
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 shadow-sm shrink-0">
                  <LinkedinIcon size={20} />
                </div>
                <div>
                  <p className="text-xs text-foreground/50 mb-0.5">LinkedIn</p>
                  <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                    {personalInfo.linkedin.replace("https://linkedin.com/", "") || "LinkedIn"}
                  </p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass p-8 rounded-3xl"
          >
            <h3 className="text-xl font-bold text-foreground mb-6">Kirim Pesan</h3>

            {/* Success Message */}
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center h-48 text-center"
              >
                <CheckCircle size={48} className="text-green-500 mb-4" />
                <h4 className="font-bold text-foreground text-lg mb-2">Pesan Terkirim!</h4>
                <p className="text-sm text-foreground/60">
                  Terima kasih sudah menghubungi saya. Saya akan membalas secepatnya.
                </p>
              </motion.div>
            ) : (
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Nama kamu"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-background/50 border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-foreground/40"
                  />
                  <input
                    type="email"
                    placeholder="Email kamu"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-background/50 border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-foreground/40"
                  />
                </div>
                <textarea
                  rows={5}
                  placeholder="Tulis pesan kamu di sini..."
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-background/50 border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none placeholder:text-foreground/40"
                />
                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:bg-secondary hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-2"
                >
                  <Send size={16} />
                  Kirim Pesan
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
