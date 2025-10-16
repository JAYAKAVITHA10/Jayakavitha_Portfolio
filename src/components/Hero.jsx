import React from "react";
import { motion } from "framer-motion";
import useTypewriter from "../hooks/useTypewriter";
import { profile } from "../data/resumeData";
import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";

export default function Hero() {
  const { text, cursor } = useTypewriter(
    [
      "Frontend Developer",
      "React & .NET Developer",
      "Document Automation Enthusiast"
    ],
    70,
    450
  );

  return (
    <section id="home" className="min-h-screen flex items-center">
      <div className="max-w-6xl mx-auto w-full flex flex-col md:flex-row items-center gap-10 px-6">
        {/* Left text */}
        <motion.div
          className="flex-1 text-center md:text-left"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="text-indigo-200 mb-2">Hello, I'm</h2>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-3">
            {profile.name}
          </h1>

          <h3 className="text-2xl md:text-3xl font-medium text-indigo-100">
            {text}
            <span className="ml-1 text-indigo-200">{cursor}</span>
          </h3>

          <p className="mt-6 text-indigo-100 max-w-xl leading-relaxed">
            {profile.title} — {` `}{` `} 
            Frontend developer experienced in building responsive UI and document automation solutions.
          </p>

          <div className="mt-8 flex flex-wrap gap-3 justify-center md:justify-start">
            <a className="px-4 py-2 rounded-full bg-white text-indigo-700 font-medium glow-button" href={profile.github} target="_blank" rel="noreferrer">
              <FaGithub className="inline mr-2" /> GitHub
            </a>
            <a className="px-4 py-2 rounded-full bg-indigo-600/95 text-white font-medium hover:brightness-110" href={profile.linkedin} target="_blank" rel="noreferrer">
              <FaLinkedin className="inline mr-2" /> LinkedIn
            </a>
            <a className="px-4 py-2 rounded-full bg-white text-indigo-700 font-medium" href={profile.resume} download>
              <FaDownload className="inline mr-2" /> Resume
            </a>
          </div>
        </motion.div>

        {/* Right image */}
        <motion.div
          className="flex-1 flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-full p-1 bg-gradient-to-br from-indigo-400 to-indigo-700 shadow-2xl">
            <img
              src="/assests/Jayakavitha_Photo.jpg"
              alt="Jayakavitha"
              className="w-full h-full object-cover rounded-full border-4 border-white"
            />
            {/* subtle decorative ring */}
            <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-20 h-6 rounded-full bg-indigo-800/60 blur-sm" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
