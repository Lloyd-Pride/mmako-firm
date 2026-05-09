import { motion } from "motion/react";
import { Briefcase, FileText, Scale, Shield } from "lucide-react";
import { CTASection } from "../components/sections/CTASection";

const SERVICES = [
  {
    icon: Briefcase,
    title: "Business & Corporate Advisory",
    description: "Solid foundations for modern enterprises. We help you structure your business for scale and success.",
    features: ["Company formation", "Structuring & restructuring", "Shareholder agreements", "Corporate governance"]
  },
  {
    icon: FileText,
    title: "Commercial Contracts",
    description: "Bulletproof agreements that protect your interests while facilitating business.",
    features: ["Drafting bespoke contracts", "Review & risk analysis", "Contract negotiation", "Terms of service & privacy policies"]
  },
  {
    icon: Scale,
    title: "Dispute Resolution & Litigation",
    description: "Strong representation when things go wrong. We aim to resolve matters efficiently.",
    features: ["Contract & commercial disputes", "Debt recovery", "Business & shareholder disputes", "Alternative dispute resolution"]
  },
  {
    icon: Shield,
    title: "Ongoing Legal Support",
    description: "Your external in-house counsel. Proactive support to prevent issues before they arise.",
    features: ["Monthly retainers", "Preventative legal support", "On-demand advisory access", "Compliance checks"]
  }
];

export function Services() {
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
            Legal services designed for <br className="hidden md:block"/> everyday needs
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-white/60 font-light max-w-2xl mx-auto"
          >
            Comprehensive legal solutions delivered with clarity and commercial awareness.
          </motion.p>
        </div>
      </section>

      {/* SERVICES LIST */}
      <section className="py-24 px-6 md:py-32 relative overflow-hidden bg-zinc-900 border-t border-white/5">
        <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-[#C9A227] opacity-[0.03] blur-[150px] rounded-full pointer-events-none" />
        <div className="max-w-5xl mx-auto flex flex-col gap-12 md:gap-24 relative z-10">
          {SERVICES.map((service, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-8 md:gap-16 items-start"
            >
              <div className="bg-white/[0.02] border border-white/5 backdrop-blur-sm rounded-lg p-10 flex flex-col items-start h-full hover:border-[#C9A227]/30 transition-all group">
                <div className="w-full flex items-center justify-between mb-8">
                  <service.icon className="w-10 h-10 text-[#C9A227]" />
                  <span className="text-[10px] text-[#C9A227] font-bold uppercase tracking-widest block">0{i + 1}</span>
                </div>
                <h2 className="text-3xl font-bold mb-4">{service.title}</h2>
                <p className="text-zinc-500 leading-relaxed">{service.description}</p>
                {service.title === "Dispute Resolution & Litigation" && (
                  <div className="mt-8 pt-6 border-t border-[#C9A227]/20 w-full text-[#C9A227] font-bold text-sm tracking-wide">
                    We aim to resolve matters efficiently.
                  </div>
                )}
              </div>
              <div className="pt-4">
                <h3 className="text-[10px] tracking-widest uppercase text-zinc-500 font-bold mb-6">Key Focus Areas</h3>
                <ul className="flex flex-col gap-4">
                  {service.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-4 pb-4 border-b border-white/5 last:border-0">
                      <div className="w-2 h-2 rounded-full bg-[#C9A227] mt-2.5 shrink-0" />
                      <span className="text-lg text-white/80">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <CTASection headline="Discuss your legal needs" />
    </div>
  );
}
