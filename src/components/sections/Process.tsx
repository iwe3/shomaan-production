import { motion } from "framer-motion";
import { Container } from "../ui/Container";

const STEPS = [
  {
    num: "01",
    title: "Discovery & Research",
    desc: "We dive deep into your brand, audience, and market landscape to identify core opportunities."
  },
  {
    num: "02",
    title: "Strategy Formulation",
    desc: "Developing a robust, multi-channel blueprint tailored specifically to scale your unique objectives."
  },
  {
    num: "03",
    title: "Creative Execution",
    desc: "Our creative and technical teams bring the strategy to life with compelling, high-converting assets."
  },
  {
    num: "04",
    title: "Continuous Optimization",
    desc: "We rigorously track performance metrics, shifting tactics in real-time to maximize campaign ROI."
  }
];

export function Process() {
  return (
    <section className="py-24 bg-white">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm tracking-wide uppercase mb-4">
            Our Methodology
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">How We Drive Growth.</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          
          {/* Connecting line for desktop */}
          <div className="hidden lg:block absolute top-[40px] left-0 w-full h-[2px] bg-slate-100" />

          {STEPS.map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="relative z-10"
            >
              <div className="w-20 h-20 bg-white border-4 border-slate-50 text-blue-600 font-bold text-2xl rounded-full flex items-center justify-center shadow-lg shadow-slate-200/50 mb-8 mx-auto xl:mx-0">
                {step.num}
              </div>
              <div className="text-center xl:text-left">
                <h3 className="text-xl font-bold text-slate-900 mb-4">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
