import { motion } from "motion/react";
import { CTASection } from "../components/sections/CTASection";

export function About() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* HERO SECTION */}
      <section className="pt-40 pb-20 md:pt-52 md:pb-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl leading-[1.1] mb-8"
          >
            A modern approach <br className="hidden md:block"/> to legal practice
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-white/60 font-light"
          >
            Built for the pace of modern business.
          </motion.p>
        </div>
      </section>

      {/* SECTION 1 */}
      <section className="py-24 px-6 bg-zinc-900 border-y border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-4xl font-serif text-white/90 leading-relaxed"
          >
            Mmako Inc. was built to provide clear, practical legal support to businesses and everyday people.
          </motion.p>
        </div>
      </section>

      {/* SECTION 2: PHILOSOPHY */}
      <section className="py-24 md:py-40 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-sm tracking-widest text-[#C9A227] uppercase font-bold mb-4">Our Philosophy</h2>
              <h3 className="text-4xl md:text-5xl font-light mb-8 pt-3 border-t border-[#C9A227] inline-block">Guided by clarity and precision.</h3>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid sm:grid-cols-2 gap-8"
            >
              {[
                { title: "Clarity over complexity", desc: "We strip away the legal jargon to give you straight answers." },
                { title: "Business-first thinking", desc: "Advice that aligns with your commercial objectives." },
                { title: "Strong representation", desc: "Fierce advocacy ensuring you get a fair outcome." },
                { title: "Accessible communication", desc: "No more waiting for days to hear back from your lawyer." }
              ].map((item, i) => (
                <div key={i} className="flex flex-col gap-3 border-t border-white/10 pt-6">
                  <h4 className="text-xl font-bold">{item.title}</h4>
                  <p className="text-zinc-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 3: DIFFERENCE */}
      <section className="py-24 md:py-32 px-6 bg-zinc-900 border-t border-white/5 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C9A227] opacity-[0.03] blur-[150px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-light mb-16"
          >
            We are not a traditional law firm.
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-8 text-left">
            {[
              { title: "No unnecessary legal jargon", desc: "We communicate in plain English so you always understand where you stand and what your options are." },
              { title: "Faster, more responsive", desc: "Business moves fast, and so do we. We leverage modern tools to ensure quick turnarounds." },
              { title: "Focused on outcomes", desc: "We don't focus on billable hours; we focus on solving your problem as efficiently as possible." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 bg-white/[0.02] border border-white/5 hover:border-[#C9A227]/30 transition-all rounded-lg backdrop-blur-sm"
              >
                <div className="w-1.5 h-6 bg-[#C9A227] mb-6" />
                <h4 className="text-2xl font-bold mb-4">{item.title}</h4>
                <p className="text-zinc-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection headline="Ready to work with us?" />
    </div>
  );
}
