import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Button } from "../ui/Button";

interface CTASectionProps {
  headline?: string;
}

export function CTASection({ headline = "Need legal support?" }: CTASectionProps) {
  return (
    <section className="py-32 relative overflow-hidden bg-zinc-900 border-t border-white/5">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#C9A227] opacity-[0.04] blur-[150px] rounded-full pointer-events-none" />
      <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center space-x-3 mb-6"
        >
          <div className="h-[1px] w-12 bg-[#C9A227]"></div>
          <span className="text-[#C9A227] uppercase tracking-[0.3em] text-[10px] font-bold">Take Action</span>
          <div className="h-[1px] w-12 bg-[#C9A227]"></div>
        </motion.div>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl lg:text-6xl font-light mb-10"
        >
          {headline}
        </motion.h2>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <Link to="/contact">
            <Button variant="secondary" size="lg">Book Consultation</Button>
          </Link>
          <a href="https://wa.me/27110000000" target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="lg" className="flex items-center space-x-2">
              <span>Chat on WhatsApp</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
            </Button>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
