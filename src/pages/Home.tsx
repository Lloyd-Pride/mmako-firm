import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Briefcase, FileText, Scale, Shield } from "lucide-react";
import { Button } from "../components/ui/Button";
import { CTASection } from "../components/sections/CTASection";

const FADE_UP = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
};

const STAGGER = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

export function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden px-6 lg:px-12">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#C9A227] opacity-[0.07] blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[-5%] left-[-5%] w-[400px] h-[400px] bg-white opacity-[0.03] blur-[100px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div 
            initial="hidden"
            animate="show"
            variants={STAGGER}
            className="max-w-4xl"
          >
            <motion.div variants={FADE_UP} className="inline-flex items-center space-x-3 mb-6">
              <div className="h-[1px] w-12 bg-[#C9A227]"></div>
              <span className="text-[#C9A227] uppercase tracking-[0.3em] text-[10px] font-bold">Modern Legal Partner</span>
            </motion.div>
            <motion.h1 variants={FADE_UP} className="text-5xl md:text-6xl lg:text-7xl font-light leading-[1.1] mb-8">
              Practical legal support for businesses, built for a <span className="italic font-serif text-[#C9A227]">fast moving world.</span>
            </motion.h1>
            <motion.p variants={FADE_UP} className="text-zinc-400 text-lg max-w-xl mb-10 leading-relaxed">
              A modern legal partner for every stage of growth. We simplify complexity so you can focus on building what matters.
            </motion.p>
            <motion.div variants={FADE_UP} className="flex flex-col sm:flex-row gap-6">
              <Link to="/contact">
                <Button variant="secondary" size="lg">Get Started</Button>
              </Link>
              <a href="https://wa.me/27110000000" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="lg" className="flex items-center space-x-2">
                  <span>WhatsApp Us</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                </Button>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="border-t border-white/5 pt-8 pb-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { title: "Clear Advice", subtitle: "Actionable Strategies" },
              { title: "Business Focused", subtitle: "Growth Mindset" },
              { title: "Fast Response", subtitle: "Agile Communication" },
              { title: "Strong Representation", subtitle: "Proven Outcomes" }
            ].map((item, i) => (
              <div key={i} className="flex flex-col">
                <span className="text-white font-bold text-xl mb-1">{item.title}</span>
                <span className="text-zinc-500 text-xs uppercase tracking-wider">{item.subtitle}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO WE WORK WITH */}
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl mb-16"
          >
            Who we work with
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Founders & startups", desc: "Setting up right from day one." },
              { title: "Growing businesses", desc: "Scaling with solid legal foundations." },
              { title: "Established companies", desc: "Ongoing compliance and advisory." },
              { title: "Individuals in disputes", desc: "Fierce, practical representation." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 border border-white/10 rounded-2xl bg-white/[0.01] hover:bg-white/[0.03] transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-gold-500/10 flex items-center justify-center mb-6">
                  <div className="w-2 h-2 rounded-full bg-gold-500" />
                </div>
                <h3 className="text-xl font-medium mb-3">{item.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="py-24 md:py-32 bg-zinc-900 border-y border-white/5 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
            <div>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-5xl mb-4"
              >
                Specialized Services
              </motion.h2>
              <p className="text-white/60 max-w-md">Focused expertise to protect and grow your interests.</p>
            </div>
            <Link to="/services" className="group flex items-center gap-2 text-gold-500 hover:text-gold-400 transition-colors">
              <span className="uppercase tracking-widest text-sm font-medium">View all services</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                icon: Briefcase,
                title: "Business & Corporate Advisory",
                items: ["Company setup", "Structuring", "Governance"],
                link: "/services"
              },
              {
                icon: FileText,
                title: "Commercial Contracts",
                items: ["Drafting", "Review", "Negotiation"],
                link: "/services"
              },
              {
                icon: Scale,
                title: "Dispute Resolution & Litigation",
                items: ["Commercial disputes", "Debt recovery"],
                link: "/services"
              },
              {
                icon: Shield,
                title: "Ongoing Legal Support",
                items: ["Retainers", "Advisory access"],
                link: "/services"
              }
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link to={service.link} className="block group p-8 bg-white/[0.02] border border-white/5 hover:border-[#C9A227]/30 transition-all rounded-lg backdrop-blur-sm h-full">
                  <div className="flex items-center justify-between mb-6">
                    <service.icon className="w-8 h-8 text-[#C9A227]" />
                    <span className="text-[10px] text-[#C9A227] font-bold uppercase tracking-widest block">0{i + 1}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                  <ul className="flex flex-col gap-3">
                    {service.items.map((item, j) => (
                      <li key={j} className="text-zinc-500 text-sm leading-relaxed flex items-center gap-3">
                        <span className="w-1 h-1 rounded-full bg-white/20" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY MMAKO INC. */}
      <section className="py-24 md:py-40 px-6 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gold-500/5 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/3" />
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl mb-8 leading-[1.1]">
              Legal support that makes business sense
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <ul className="space-y-8">
              {[
                "Clear, practical advice",
                "Fast response times",
                "Commercially focused thinking",
                "Straightforward communication"
              ].map((text, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-gold-500/10 flex items-center justify-center shrink-0 mt-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-gold-500" />
                  </div>
                  <span className="text-xl text-white/80">{text}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="py-24 md:py-32 bg-zinc-900 border-y border-white/5 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl text-center mb-20"
          >
            How we work
          </motion.h2>
          
          <div className="grid md:grid-cols-3 gap-12 text-center">
            {[
              { step: "01", title: "Understand your situation" },
              { step: "02", title: "Identify risks and options" },
              { step: "03", title: "Act with a clear strategy" }
            ].map((phase, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative"
              >
                <div className="text-8xl font-serif text-white/[0.03] font-bold absolute -top-8 left-1/2 -translate-x-1/2 z-0">
                  {phase.step}
                </div>
                <div className="relative z-10 pt-8">
                  <div className="w-12 h-12 mx-auto border border-white/10 rounded-full flex items-center justify-center mb-6 bg-[#050505]">
                    <span className="text-gold-500 font-serif">{phase.step}</span>
                  </div>
                  <h3 className="text-xl font-medium">{phase.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection />
    </div>
  );
}
