import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Hero } from "@/components/sections/Hero";
import { AboutMe } from "@/components/sections/AboutMe";
import { Skills } from "@/components/sections/Skills";
import { Portfolio } from "@/components/sections/Portfolio";
import { Experience } from "@/components/sections/Experience";
import { Achievements } from "@/components/sections/Achievements";
import { Contact } from "@/components/sections/Contact";

// ================================================================
// HALAMAN UTAMA PORTFOLIO
// ================================================================
// Urutan section: Home → About → Skills → Portfolio → Experience → Achievements → Contact
// Untuk mengubah data di setiap section, edit file: src/data/portfolio.ts
// ================================================================

export default function Home() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main className="flex-1 flex flex-col">
        {/* 1. HOME */}
        <Hero />

        {/* 2. ABOUT ME */}
        <AboutMe />

        {/* 3. SKILLS */}
        <Skills />

        {/* 4. PORTFOLIO */}
        <Portfolio />

        {/* 5. EXPERIENCE */}
        <Experience />

        {/* 6. ACHIEVEMENTS */}
        <Achievements />

        {/* 7. CONTACT */}
        <Contact />
      </main>
      <Footer />
    </>
  );
}
