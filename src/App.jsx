import React from "react";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="app-bg min-h-screen text-white overflow-x-hidden">
      {/* Navbar */}
      <header className="w-full fixed top-0 left-0 z-50 bg-indigo-950/60 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-lg font-semibold tracking-wide">JAYAKAVITHA</div>
          <nav className="hidden md:flex gap-6 text-sm text-indigo-100">
            <a href="#home" className="hover:text-white transition">Home</a>
            <a href="#about" className="hover:text-white transition">About</a>
            <a href="#skills" className="hover:text-white transition">Skills</a>
            <a href="#projects" className="hover:text-white transition">Projects</a>
            <a href="#contact" className="hover:text-white transition">Contact</a>
          </nav>
        </div>
      </header>

      <main className="pt-24">
        <Hero />
        <div className="max-w-6xl mx-auto px-6 md:px-10 space-y-24">
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </div>
      </main>

      <Footer />
    </div>
  );
}
