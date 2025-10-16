import React from "react";
import { motion } from "framer-motion";
import { projects } from "../data/resumeData";

export default function Projects() {
  return (
    <motion.section id="projects" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
      <h2 className="text-3xl font-bold mb-6">Projects</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <motion.article key={i} className="glass-card p-6 rounded-xl"
            whileHover={{ translateY: -6, boxShadow: "0 12px 40px rgba(2,6,23,0.45)" }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <h3 className="text-lg font-semibold mb-2">{p.title}</h3>
            <p className="text-indigo-100 text-sm mb-3">{p.desc}</p>
            <div className="flex flex-wrap gap-2">
              {p.tech.map((t, j) => <span key={j} className="text-xs px-2 py-1 bg-white/6 rounded-full">{t}</span>)}
            </div>
            <div className="mt-4">
              <a href={p.link} className="text-indigo-100 text-sm underline">View</a>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
}
