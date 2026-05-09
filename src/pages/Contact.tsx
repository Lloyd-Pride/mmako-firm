import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { Button } from "../components/ui/Button";

export function Contact() {
  const [formState, setFormState] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("submitting");
    // Simulate network request
    setTimeout(() => {
      setFormState("success");
    }, 1500);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <section className="pt-40 pb-20 md:pt-52 md:pb-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl leading-[1.1] mb-8"
          >
            Get in touch
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-white/60 font-light max-w-2xl mx-auto"
          >
            We aim to respond within 24 hours. Let us discuss how we can support your business.
          </motion.p>
        </div>
      </section>

      <section className="py-24 px-6 mb-20 relative overflow-hidden">
        <div className="absolute bottom-0 left-[-10%] w-[500px] h-[500px] bg-[#C9A227] opacity-[0.03] blur-[150px] rounded-full pointer-events-none" />
        <div className="max-w-5xl mx-auto grid md:grid-cols-5 gap-16 items-start relative z-10">
          
          {/* Contact Details */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="md:col-span-2 space-y-12"
          >
            <div>
              <h3 className="text-[10px] tracking-widest text-[#C9A227] uppercase font-bold mb-6">Direct Contact</h3>
              <div className="space-y-6">
                <a href="mailto:contact@mmakoinc.co.za" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-white/[0.02] border border-white/5 flex items-center justify-center group-hover:border-[#C9A227]/30 transition-colors backdrop-blur-sm">
                    <Mail className="w-5 h-5 text-zinc-400 group-hover:text-[#C9A227] transition-colors" />
                  </div>
                  <span className="text-lg font-bold group-hover:text-[#C9A227] transition-colors">contact@mmakoinc.co.za</span>
                </a>
                <a href="tel:+27110000000" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-white/[0.02] border border-white/5 flex items-center justify-center group-hover:border-[#C9A227]/30 transition-colors backdrop-blur-sm">
                    <Phone className="w-5 h-5 text-zinc-400 group-hover:text-[#C9A227] transition-colors" />
                  </div>
                  <span className="text-lg font-bold group-hover:text-[#C9A227] transition-colors">+27 11 000 0000</span>
                </a>
                <a href="https://wa.me/27110000000" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-white/[0.02] border border-white/5 flex items-center justify-center group-hover:border-[#25D366]/30 transition-colors backdrop-blur-sm">
                    <MessageCircle className="w-5 h-5 text-zinc-400 group-hover:text-[#25D366] transition-colors" />
                  </div>
                  <span className="text-lg font-bold group-hover:text-[#25D366] transition-colors">WhatsApp Us</span>
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-[10px] tracking-widest text-[#C9A227] uppercase font-bold mb-6">Office</h3>
              <p className="text-zinc-400 text-lg leading-relaxed pt-2 border-t border-white/10">
                Sandton District,<br />
                Johannesburg,<br />
                South Africa
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="md:col-span-3 bg-white/[0.02] border border-white/5 rounded-lg p-8 md:p-12 relative overflow-hidden backdrop-blur-sm"
          >
            <AnimatePresence mode="wait">
              {formState === "success" ? (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex flex-col items-center justify-center text-center py-20"
                >
                  <div className="w-20 h-20 bg-[#C9A227]/10 text-[#C9A227] rounded-full flex items-center justify-center mb-6">
                    <Mail className="w-8 h-8" />
                  </div>
                  <h3 className="text-3xl font-bold mb-4">Message Sent</h3>
                  <p className="text-zinc-500 max-w-sm mb-8">
                    Thank you for reaching out. A member of our team will be in touch within 24 hours.
                  </p>
                  <Button onClick={() => setFormState("idle")} variant="outline">Send another message</Button>
                </motion.div>
              ) : (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-6"
                >
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="name" className="text-xs uppercase tracking-widest text-zinc-500 font-bold">Name</label>
                      <input 
                        required
                        type="text" 
                        id="name"
                        className="bg-[#050505] border border-white/10 rounded-sm px-4 py-3 text-white outline-none focus:border-[#C9A227]/50 transition-colors"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="phone" className="text-xs uppercase tracking-widest text-zinc-500 font-bold">Phone</label>
                      <input 
                        required
                        type="tel" 
                        id="phone"
                        className="bg-[#050505] border border-white/10 rounded-sm px-4 py-3 text-white outline-none focus:border-[#C9A227]/50 transition-colors"
                      />
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-xs uppercase tracking-widest text-zinc-500 font-bold">Email</label>
                    <input 
                      required
                      type="email" 
                      id="email"
                      className="bg-[#050505] border border-white/10 rounded-sm px-4 py-3 text-white outline-none focus:border-[#C9A227]/50 transition-colors"
                    />
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="text-xs uppercase tracking-widest text-zinc-500 font-bold">Message</label>
                    <textarea 
                      required
                      id="message"
                      rows={5}
                      className="bg-[#050505] border border-white/10 rounded-sm px-4 py-3 text-white outline-none focus:border-[#C9A227]/50 transition-colors resize-none"
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    disabled={formState === "submitting"}
                    className="w-full mt-4"
                    size="lg"
                  >
                    {formState === "submitting" ? "Sending..." : "Send Message"}
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

        </div>
      </section>
    </div>
  );
}
