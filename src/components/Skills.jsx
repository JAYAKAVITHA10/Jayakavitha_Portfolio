import React from "react";
import { motion } from "framer-motion";
import { skills } from "../data/resumeData";

export default function Skills() {
  return (
    <motion.section id="skills" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
      <h2 className="text-3xl font-bold mb-6">Skills</h2>
      <div className="flex flex-wrap gap-3">
        {skills.map((s, i) => (
          <span key={i} className="px-4 py-2 text-sm bg-white/6 border border-white/8 rounded-full">
            {s}
          </span>
        ))}
      </div>
    </motion.section>
  );
}
