import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Container } from "../ui/Container";

const TESTIMONIALS = [
  {
    name: "Sarah Jenkins",
    role: "CMO, TechNova",
    content: "Shomaan completely transformed our digital strategy. Their data-driven approach and creative execution led to a 300% increase in qualified leads within the first quarter.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  },
  {
    name: "Michael Chen",
    role: "Founder, Zenith Health",
    content: "The level of professionalism and the sheer quality of their PR networks is unmatched. They secured top-tier media placements that put us on the global map.",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  },
  {
    name: "Elena Rodriguez",
    role: "VP Marketing, Lumina",
    content: "Their influencer campaigns are flawless. They understand exactly how to partner brands with the right voices for truly authentic and highly converting content.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  }
];

export function Testimonials() {
  return (
    <section className="py-24 bg-slate-50 overflow-hidden">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Valued by Industry Leaders.</h2>
          <p className="text-lg text-slate-600">Don't just take our word for it. Here is what leading executives say about partnering with Shomaan Production.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 mb-6 text-amber-400">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} fill="currentColor" size={20} />
                  ))}
                </div>
                <p className="text-slate-700 text-lg leading-relaxed mb-8">
                  "{t.content}"
                </p>
              </div>
              
              <div className="flex items-center gap-4">
                <img src={t.avatar} alt={t.name} className="w-14 h-14 rounded-full object-cover" />
                <div>
                  <h4 className="font-bold text-slate-900">{t.name}</h4>
                  <p className="text-sm text-slate-500">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
