import React from "react";
import { motion } from "framer-motion";
import { experience } from "../data/resumeData";

export default function Experience() {
  return (
    <motion.section id="experience" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
      <h2 className="text-3xl font-bold mb-6">Experience</h2>
      <div className="space-y-4">
        {experience.map((e, i) => (
          <div key={i} className="glass-card p-4 rounded-xl">
            <div className="flex items-start justify-between">
              <div>
                <div className="font-semibold">{e.role}</div>
                <div className="text-sm opacity-90">{e.company}</div>
              </div>
              <div className="text-sm opacity-80">{e.from} — {e.to}</div>
            </div>
            <ul className="mt-3 list-disc ml-5 text-indigo-100 text-sm">
              {e.bullets.map((b, idx) => <li key={idx}>{b}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
