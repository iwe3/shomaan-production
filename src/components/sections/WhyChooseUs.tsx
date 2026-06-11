import { motion } from "framer-motion";
import { Zap, Target, LineChart, HeadphonesIcon } from "lucide-react";
import { Container } from "../ui/Container";

const FEATURES = [
  {
    icon: <Target size={24} className="text-blue-500" />,
    title: "Data-Driven Strategies",
    desc: "Every campaign is backed by deep analytics, ensuring maximum ROI and verifiable growth metrics."
  },
  {
    icon: <LineChart size={24} className="text-emerald-500" />,
    title: "Proven Track Record",
    desc: "A history of scaling both startups and enterprise businesses across complex competitive landscapes."
  },
  {
    icon: <Zap size={24} className="text-orange-500" />,
    title: "Agile Execution",
    desc: "We adapt immediately to digital trends, keeping your brand relevant and ahead of the curve."
  },
  {
    icon: <HeadphonesIcon size={24} className="text-purple-500" />,
    title: "Dedicated Support",
    desc: "Your success is our priority. Enjoy round-the-clock access to your dedicated account manager."
  }
];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-white relative flex items-center overflow-hidden border-y border-slate-100">
      
      {/* Background Graphic */}
      <div className="absolute left-0 top-0 w-1/3 h-full bg-gradient-to-r from-emerald-500/5 to-transparent pointer-events-none" />
      <div 
        className="absolute inset-0 opacity-[0.03]" 
        style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '30px 30px' }}
      />

      <Container className="relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight tracking-tight text-slate-900">
              Why Elite Brands <br /> Trust <span className="text-blue-500">Shomaan</span>.
            </h2>
            <p className="text-lg text-slate-500 mb-10 max-w-lg">
              We do not just execute campaigns; we architect growth engines. Our approach combines creative brilliance with rigorous performance marketing to deliver results that impact your bottom line.
            </p>

            <div className="space-y-8">
              {FEATURES.map((feat, i) => (
                 <motion.div 
                   key={i}
                   className="flex gap-4"
                   initial={{ opacity: 0, x: -20 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   viewport={{ once: true }}
                   transition={{ duration: 0.5, delay: i * 0.1 }}
                 >
                   <div className="mt-1 w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 shadow-sm">
                     {feat.icon}
                   </div>
                   <div>
                     <h4 className="text-xl font-bold mb-2 text-slate-900">{feat.title}</h4>
                     <p className="text-slate-500 leading-relaxed max-w-md">{feat.desc}</p>
                   </div>
                 </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
             className="relative"
             initial={{ opacity: 0, scale: 0.95 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
          >
            {/* abstract glassmorphic visual representation of performance */}
            <div className="aspect-[4/5] md:aspect-square bg-slate-50 rounded-[32px] border border-slate-100 p-8 shadow-2xl shadow-slate-200/50 relative overflow-hidden flex flex-col">
              
              {/* decorative lights */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[80px]" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/10 blur-[80px]" />

              <div className="flex-1 flex flex-col justify-end gap-4 z-10">
                {/* Mock Chart Bars */}
                <div className="flex items-end gap-4 h-48 w-full">
                  {[40, 60, 45, 80, 55, 95].map((height, idx) => (
                    <motion.div 
                      key={idx}
                      className="flex-1 rounded-t-lg bg-gradient-to-t from-blue-500/80 to-blue-400"
                      initial={{ height: 0 }}
                      whileInView={{ height: `${height}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 + (idx * 0.1), ease: "easeOut" }}
                    />
                  ))}
                </div>
                
                {/* Mock data card */}
                <motion.div 
                  className="bg-white/80 backdrop-blur-xl border border-white rounded-2xl p-6 shadow-xl shadow-slate-200/50"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                >
                  <p className="text-sm font-bold text-slate-400 mb-1 uppercase tracking-wider">Average ROI Increase</p>
                  <p className="text-5xl font-extrabold text-slate-900">+342%</p>
                  <div className="w-full h-2 bg-slate-100 rounded-full mt-4 overflow-hidden">
                     <motion.div 
                       className="h-full bg-emerald-500 rounded-full"
                       initial={{ width: 0 }}
                       whileInView={{ width: "85%" }}
                       viewport={{ once: true }}
                       transition={{ duration: 1.5, delay: 1 }}
                     />
                  </div>
                </motion.div>
              </div>

            </div>
          </motion.div>

        </div>
      </Container>
    </section>
  );
}
