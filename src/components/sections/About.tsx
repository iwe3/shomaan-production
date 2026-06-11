import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Container } from "../ui/Container";

const VALUES = [
  "Strategic Vision & Innovation",
  "Data-Driven Results",
  "Transparent Communication",
  "Uncompromising Quality"
];

const STATS = [
  { value: "500+", label: "Clients Served" },
  { value: "1000+", label: "Campaigns Managed" },
  { value: "150M+", label: "Reach Generated" },
  { value: "10+", label: "Years Experience" },
];

export function About() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <Container>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Image Composition */}
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] md:aspect-square lg:aspect-[4/5] shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Our Agency Team" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
            </div>

            {/* Floating Experience Badge */}
            <motion.div 
              className="absolute -bottom-8 -right-8 md:bottom-12 md:-right-12 bg-white p-6 rounded-2xl shadow-xl max-w-[200px]"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="flex items-center gap-4 mb-2">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 font-bold text-xl">10</span>
                </div>
                <p className="font-bold text-slate-900 leading-tight">Years<br/>Experience</p>
              </div>
              <p className="text-sm text-slate-500">Delivering excellence in digital spaces.</p>
            </motion.div>
          </motion.div>

          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block py-1 px-3 rounded-full bg-blue-100 text-blue-700 font-bold text-sm tracking-wide uppercase mb-4">
                Our Story
              </span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight tracking-tight">
                Empowering Brands in the Digital Era.
              </h2>
              <p className="text-lg text-slate-600 mb-6">
                Shomaan Production is a premium digital marketing & PR agency dedicated to elevating brands. We fuse creativity with data-driven strategy to craft campaigns that resonate, engage, and convert.
              </p>
              <p className="text-lg text-slate-600 mb-10">
                Our mission is simple: to make your brand impossible to ignore. From viral social amplification to reputation management, we handle the complexities of digital growth so you can focus on leading your industry.
              </p>
            </motion.div>

            <motion.div 
              className="grid sm:grid-cols-2 gap-4 mb-12"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.1 }
                }
              }}
            >
              {VALUES.map((value, i) => (
                <motion.div 
                  key={i}
                  variants={{
                    hidden: { opacity: 0, scale: 0.9 },
                    visible: { opacity: 1, scale: 1 }
                  }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="text-blue-500 shrink-0" size={20} />
                  <span className="text-slate-800 font-medium">{value}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8 border-t border-slate-100">
              {STATS.map((stat, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <p className="text-3xl font-extrabold text-blue-600 mb-1">{stat.value}</p>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{stat.label}</p>
                </motion.div>
              ))}
            </div>

          </div>

        </div>
      </Container>
    </section>
  );
}
