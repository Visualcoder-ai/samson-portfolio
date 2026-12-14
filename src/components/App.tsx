"use client";

import { useEffect } from "react";
import { SmoothScroll } from "@/lib/scroll";
import { useRevealObserver } from "@/lib/hooks";
import Navigation from "@/components/Navigation";
import Hero from "@/components/hero/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Work from "@/components/sections/Work";
import Certifications from "@/components/sections/Certifications";
import Experience from "@/components/sections/Experience";
import Achievements from "@/components/sections/Achievements";
import Contact from "@/components/sections/Contact";

export default function App() {
  useRevealObserver();

  return (
    <SmoothScroll>
      <Navigation />
      <main className="relative flex flex-col min-h-screen">
        <Hero />
        <About />
        <Skills />
        <Work />
        <Certifications />
        <Experience />
        <Achievements />
        <Contact />
      </main>
    </SmoothScroll>
  );
}

