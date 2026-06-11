import { motion } from "framer-motion";
import { Container } from "../ui/Container";
import { Button } from "../ui/Button";
import { ArrowRight, MapPin, Clock } from "lucide-react";

const POSITIONS = [
  {
    title: "Senior Performance Marketer",
    type: "Full-time",
    location: "Remote / Hybrid",
  },
  {
    title: "Social Media Strategist",
    type: "Full-time",
    location: "New York, NY",
  },
  {
    title: "PR & Communications Manager",
    type: "Contract",
    location: "Remote",
  }
];

export function Careers() {
  return (
    <section className="py-24 bg-slate-50 text-slate-900 border-b border-slate-200">
      <Container>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
             initial={{ opacity: 0, x: -30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 bg-blue-500/10 text-blue-600 rounded-full text-sm font-bold tracking-wide uppercase mb-6">
              Join Our Team
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 leading-tight">Build the Future of <br className="hidden md:block"/> Digital Marketing.</h2>
            <p className="text-slate-500 text-lg mb-8 max-w-md leading-relaxed">
              We are always looking for visionary creatives, data obsessives, and strategic thinkers to join our growing agency.
            </p>
            <Button variant="dark" size="lg" rounded="xl" className="shadow-xl shadow-slate-900/20">
              View All Openings
            </Button>
          </motion.div>

          <div className="flex flex-col gap-4">
            {POSITIONS.map((pos, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group p-6 rounded-[24px] bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">{pos.title}</h3>
                  <div className="flex items-center gap-4 text-sm font-semibold text-slate-400">
                    <span className="flex items-center gap-1"><Clock size={16} /> {pos.type}</span>
                    <span className="flex items-center gap-1"><MapPin size={16} /> {pos.location}</span>
                  </div>
                </div>
                <div className="w-12 h-12 rounded-full border-2 border-slate-100 flex items-center justify-center group-hover:bg-blue-600 group-hover:border-blue-600 group-hover:text-white text-slate-400 transition-colors shrink-0">
                  <ArrowRight size={20} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
