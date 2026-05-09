import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Clock } from "lucide-react";

const POSTS = [
  {
    title: "What to do when a client doesn't pay you",
    category: "Dispute Resolution",
    date: "Mar 12, 2026",
    readTime: "5 min read",
    desc: "A practical guide to debt recovery, from standard demand letters to formal legal proceedings, ensuring you protect your cash flow."
  },
  {
    title: "Why contracts matter more than you think",
    category: "Commercial Contracts",
    date: "Feb 28, 2026",
    readTime: "4 min read",
    desc: "Handshakes are great for relationships, but terrible for business security. Here is why you need ironclad commercial agreements."
  },
  {
    title: "Common legal mistakes businesses make",
    category: "Corporate Advisory",
    date: "Jan 15, 2026",
    readTime: "6 min read",
    desc: "Learn the pitfalls most founders face in their first three years and how proper structuring can save you millions."
  }
];

export function Insights() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="pt-40 pb-20 md:pt-52 md:pb-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl leading-[1.1] mb-8"
          >
            Insights & <br className="hidden md:block"/> Perspectives
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-white/60 font-light max-w-2xl mx-auto"
          >
            Thoughts on modern law, business growth, and navigating the legal landscape.
          </motion.p>
        </div>
      </section>

      <section className="py-24 px-6 md:py-32 bg-zinc-900 border-t border-white/5 flex-grow relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#C9A227] opacity-[0.03] blur-[150px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/3" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {POSTS.map((post, i) => (
              <motion.article 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group flex flex-col h-full bg-white/[0.02] border border-white/5 rounded-lg overflow-hidden hover:border-[#C9A227]/30 transition-all backdrop-blur-sm"
              >
                <div className="p-8 flex flex-col h-full">
                  <div className="flex items-center gap-3 text-[10px] tracking-widest uppercase font-bold mb-6">
                    <span className="text-[#C9A227]">{post.category}</span>
                    <span className="text-white/20">&bull;</span>
                    <span className="flex items-center gap-1 text-zinc-500"><Clock className="w-3 h-3"/> {post.readTime}</span>
                  </div>
                  <h2 className="text-2xl font-bold mb-4 group-hover:text-[#C9A227] transition-colors leading-tight">
                    {post.title}
                  </h2>
                  <p className="text-zinc-500 text-sm leading-relaxed mb-8 flex-grow">
                    {post.desc}
                  </p>
                  <Link to="#" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:text-[#C9A227] transition-colors mt-auto text-white">
                    Read Article
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
