"use client";

import React, { useState } from "react";
import { GlowCard } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download, Mail, Check, Copy, Send, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [formState, setFormState] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const copyEmail = () => {
    navigator.clipboard.writeText("itzpriyanshudev@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setFormState("submitting");

    // Simulate async submission logic
    setTimeout(() => {
      setFormState("success");
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setFormState("idle"), 4000);
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-transparent">
      {/* Background radial highlight */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-indigo-500/5 blur-[130px] pointer-events-none z-0" />

      <div className="max-w-5xl mx-auto px-6 w-full relative z-10">
        
        {/* Section Header */}
        <div className="mb-16 text-center">
          <span className="text-xs font-mono text-indigo-400 tracking-widest uppercase">
            06 / Connect
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mt-2">
            Get in touch
          </h2>
          <p className="text-zinc-500 text-xs sm:text-sm mt-2">
            Let's work together or discuss SDE and backend internship roles.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Direct Links & Resume details */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 flex flex-col justify-between gap-6"
          >
            <GlowCard className="bg-[#09090b]/40 border border-zinc-900 p-6 rounded-xl flex-grow flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <FileText className="w-5 h-5 text-indigo-400" />
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                    CV / Profile Summary
                  </h3>
                </div>
                
                <p className="text-xs text-zinc-400 leading-relaxed mb-6">
                  Computer Science undergraduate at Parul University maintaining an **8.72 CPI**. Experienced in full-stack development with a backend focus (Node.js, Express, PostgreSQL, Prisma, Java DSA).
                </p>

                <div className="space-y-3.5 text-[11px] font-mono text-zinc-500 mb-6">
                  <div className="flex justify-between border-b border-zinc-900 pb-2">
                    <span>Degree:</span>
                    <span className="text-zinc-300 font-semibold">B.Tech Computer Science</span>
                  </div>
                  <div className="flex justify-between border-b border-zinc-900 pb-2">
                    <span>CPI / GPA:</span>
                    <span className="text-zinc-300 font-semibold">8.72 (First Class)</span>
                  </div>
                  <div className="flex justify-between border-b border-zinc-900 pb-2">
                    <span>Base Stack:</span>
                    <span className="text-zinc-300 font-semibold">Java, JavaScript, TypeScript</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  variant="primary"
                  href="public/Priyanshu_Raj_Resume.pdf"
                  external
                  className="flex-grow flex justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume PDF</span>
                </Button>
              </div>
            </GlowCard>

            {/* Quick social channels */}
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={copyEmail}
                className="flex flex-col items-center justify-center p-4 rounded-xl border border-zinc-900 bg-zinc-950/40 hover:border-zinc-800 transition-all group text-zinc-400 hover:text-white cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400 mb-1" /> : <Mail className="w-4 h-4 text-indigo-400 mb-1 group-hover:scale-110 transition-transform" />}
                <span className="text-[9px] font-mono uppercase tracking-wider">{copied ? "Copied" : "Email"}</span>
              </button>

              <a
                href="https://github.com/priyanshuraj20"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center p-4 rounded-xl border border-zinc-900 bg-zinc-950/40 hover:border-zinc-800 transition-all group text-zinc-400 hover:text-white"
              >
                <GithubIcon className="w-4 h-4 text-zinc-400 mb-1 group-hover:scale-110 transition-transform" />
                <span className="text-[9px] font-mono uppercase tracking-wider">GitHub</span>
              </a>

              <a
                href="https://linkedin.com/in/priyanshu-raj-8b4140308"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center p-4 rounded-xl border border-zinc-900 bg-zinc-950/40 hover:border-zinc-800 transition-all group text-zinc-400 hover:text-white"
              >
                <LinkedinIcon className="w-4 h-4 text-indigo-400 mb-1 group-hover:scale-110 transition-transform" />
                <span className="text-[9px] font-mono uppercase tracking-wider">LinkedIn</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Contact Message Form */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-6"
          >
            <GlowCard className="bg-[#09090b]/40 border border-zinc-900 p-6 rounded-xl h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <Send className="w-4 h-4 text-indigo-400" />
                  <h3 className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
                    Quick Message form
                  </h3>
                </div>

                <form onSubmit={handleFormSubmit} className="space-y-4">
                  {/* Name field */}
                  <div>
                    <label className="text-[9px] font-mono uppercase text-zinc-500 block mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      placeholder="e.g. Kishan Roy"
                      className="w-full bg-[#000000] border border-zinc-900 hover:border-zinc-800 focus:border-zinc-700 text-xs font-mono p-3 rounded-md focus:outline-none transition-colors placeholder:text-zinc-800"
                    />
                  </div>

                  {/* Email field */}
                  <div>
                    <label className="text-[9px] font-mono uppercase text-zinc-500 block mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="e.g. recruiter@company.com"
                      className="w-full bg-[#000000] border border-zinc-900 hover:border-zinc-800 focus:border-zinc-700 text-xs font-mono p-3 rounded-md focus:outline-none transition-colors placeholder:text-zinc-800"
                    />
                  </div>

                  {/* Message field */}
                  <div>
                    <label className="text-[9px] font-mono uppercase text-zinc-500 block mb-1">
                      Message
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      placeholder="Discussing internship opportunities..."
                      className="w-full bg-[#000000] border border-zinc-900 hover:border-zinc-800 focus:border-zinc-700 text-xs font-mono p-3 rounded-md focus:outline-none transition-colors resize-none placeholder:text-zinc-800"
                    />
                  </div>

                  {/* Feedback Message */}
                  {formState === "success" && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-[10px] font-mono text-emerald-400 bg-emerald-500/5 border border-emerald-500/20 p-2.5 rounded-md flex items-center gap-1.5"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Thank you! Your message was submitted successfully.</span>
                    </motion.div>
                  )}

                  <Button
                    type="submit"
                    variant={formState === "submitting" ? "disabled" : "primary"}
                    disabled={formState === "submitting"}
                    className="w-full flex justify-center py-3 text-xs"
                  >
                    <span>{formState === "submitting" ? "Sending..." : "Send Message"}</span>
                  </Button>
                </form>
              </div>
            </GlowCard>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
