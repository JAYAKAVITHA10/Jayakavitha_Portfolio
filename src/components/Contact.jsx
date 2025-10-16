import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";

/* Replace with your EmailJS details */
const SERVICE_ID = "service_yqfjvrz";
const TEMPLATE_ID = "template_vp6oh0g";
const PUBLIC_KEY = "2jGa00M201VMPKg7w";

export default function Contact() {
  const formRef = useRef();
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("Sending...");
    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      .then(() => {
        setStatus("Message sent — thank you!");
        formRef.current.reset();
      })
      .catch((err) => {
        console.error(err);
        setStatus("Failed to send. Check console and EmailJS config.");
      });
  };

  return (
    <motion.section id="contact" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
      <h2 className="text-3xl font-bold mb-6">Contact</h2>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="glass-card p-6 rounded-xl">
          <h3 className="font-semibold mb-2">Get in touch</h3>
          <p className="text-indigo-100 text-sm">You can reach me via email or the contact form.</p>

          <div className="mt-4 text-sm text-indigo-100">
            <div><strong>Email:</strong> jayakavithamani10@gmail.com</div>
            <div className="mt-1"><strong>Phone:</strong> 7708039382</div>
          </div>
        </div>

        <form ref={formRef} onSubmit={handleSubmit} className="p-6 glass-card rounded-xl">
          <input name="user_name" required placeholder="Your name" className="w-full p-3 mb-3 rounded bg-white/6 border border-white/6" />
          <input name="user_email" required placeholder="Email" className="w-full p-3 mb-3 rounded bg-white/6 border border-white/6" />
          <textarea name="message" required placeholder="Message" rows="5" className="w-full p-3 mb-3 rounded bg-white/6 border border-white/6" />
          <div className="flex items-center gap-4">
            <button type="submit" className="px-4 py-2 rounded-full bg-indigo-600 hover:bg-indigo-500">Send</button>
            <span className="text-sm text-indigo-100">{status}</span>
          </div>
        </form>
      </div>
    </motion.section>
  );
}
