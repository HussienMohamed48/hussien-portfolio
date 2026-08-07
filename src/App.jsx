import { useEffect, useState } from "react";
import { AnimatePresence, useReducedMotion } from "framer-motion";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Experience from "./components/sections/Experience";
import Certifications from "./components/sections/Certifications";
import Goals from "./components/sections/Goals";
import Contact from "./components/sections/Contact";
import ScrollProgressBar from "./components/ui/ScrollProgressBar";
import BackToTop from "./components/ui/BackToTop";
import CustomCursor from "./components/ui/CustomCursor";
import LoadingScreen from "./components/ui/LoadingScreen";
import { useTheme } from "./hooks/useTheme";

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const [isLoading, setIsLoading] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const timer = setTimeout(
      () => setIsLoading(false),
      prefersReducedMotion ? 300 : 1400
    );
    return () => clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen key="loader" />}
      </AnimatePresence>

      <CustomCursor />
      <ScrollProgressBar />
      <Navbar isDark={isDark} onToggleTheme={toggleTheme} />

      <main className="relative">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Goals />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}
