import React from "react";
import { motion } from "framer-motion";
import { profile, education } from "../data/resumeData";

export default function About() {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
      className="py-12"
    >
      <div className="grid md:grid-cols-3 gap-8 items-start">
        <div className="md:col-span-2">
          <h2 className="text-3xl font-bold mb-4">About</h2>
          <p className="text-indigo-100 leading-relaxed max-w-3xl">
            Frontend developer experienced in building responsive UI and document automation features for enterprise applications.
            Skilled with React, .NET MVC, C#, SQL and Python (OpenCV).
          </p>

          <div className="mt-6 grid sm:grid-cols-2 gap-3 text-indigo-100 text-sm">
            <div><strong className="text-indigo-200">Email:</strong> {profile.email}</div>
            <div><strong className="text-indigo-200">Phone:</strong> {profile.phone}</div>
            <div><strong className="text-indigo-200">Location:</strong> Thanjavur, India</div>
          </div>
        </div>

        <aside className="md:col-span-1">
          <div className="glass-card p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold mb-2 text-white">Education</h3>
            {education.map((e, i) => (
              <div key={i} className="text-indigo-100 text-sm">
                <div className="font-medium">{e.degree}</div>
                <div className="opacity-90">{e.school} • {e.year}</div>
                <div className="mt-1">Grade: {e.grade}</div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </motion.section>
  );
}
