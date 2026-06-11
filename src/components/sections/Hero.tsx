import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Play, Zap } from "lucide-react";
import { Container } from "../ui/Container";
import { Button } from "../ui/Button";
import { useRef } from "react";

export function Hero() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section ref={targetRef} id="home" className="relative min-h-screen pt-32 pb-20 overflow-hidden flex items-center bg-slate-50 text-slate-900">
      {/* Background Gradients */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-3xl"></div>
      </div>

      <Container className="relative z-10 w-full">
        <motion.div style={{ y, opacity }} className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 bg-emerald-500/10 text-emerald-500 rounded-full text-sm font-bold mb-6 tracking-wide uppercase">
                Leading Digital Agency 2026
              </span>
            </motion.div>

            <motion.h1 
              className="text-5xl md:text-7xl font-extrabold leading-[1.1] tracking-tighter mb-6 text-slate-900"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Transform Your <br />
              <span className="text-blue-500">
                Digital Presence
              </span>
            </motion.h1>

            <motion.p 
              className="text-xl text-slate-500 max-w-lg mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Helping enterprise brands grow through strategic digital marketing, social media management, PR, influencer marketing, and performance advertising.
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Button variant="primary" size="lg" rounded="xl" className="shadow-xl shadow-blue-500/20">
                View Case Studies
              </Button>
              <Button variant="outline" size="lg" rounded="xl" className="border-2 border-slate-200 bg-white shadow-sm">
                Our Process
              </Button>
            </motion.div>

            {/* Stats row inside hero */}
            <motion.div 
               className="grid grid-cols-3 gap-6 mt-16 pt-10 border-t border-slate-200"
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.6, delay: 0.5 }}
            >
              <div>
                <h4 className="text-3xl font-extrabold text-slate-900 mb-1">150M+</h4>
                <p className="text-sm font-bold text-emerald-500 uppercase tracking-widest">Reach</p>
              </div>
              <div>
                <h4 className="text-3xl font-extrabold text-slate-900 mb-1">500+</h4>
                <p className="text-sm font-bold text-blue-500 uppercase tracking-widest">Clients</p>
              </div>
              <div>
                <h4 className="text-3xl font-extrabold text-slate-900 mb-1">95%</h4>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Retention</p>
              </div>
            </motion.div>
          </div>

          <div className="relative hidden w-full lg:flex justify-center mt-10 lg:mt-0">
            <motion.div 
              className="relative w-full max-w-lg"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              {/* Glass Card */}
              <div className="bg-white/60 backdrop-blur-xl border border-white p-6 rounded-[32px] shadow-2xl shadow-slate-200/60 relative z-20">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  </div>
                  <span className="text-xs font-mono text-slate-400">CAMPAIGN_V4.DATA</span>
                </div>
                
                <div className="space-y-4">
                  <div className="flex gap-4 mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-slate-100 flex-shrink-0 animate-pulse"></div>
                    <div className="flex-1 space-y-3 py-1">
                       <div className="h-4 w-3/4 bg-slate-200 rounded animate-pulse"></div>
                       <div className="h-4 w-1/2 bg-slate-200 rounded animate-pulse"></div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-3 pt-2">
                    <div className="h-28 bg-emerald-500/10 rounded-2xl flex flex-col items-center justify-center p-2 text-center group hover:bg-emerald-500/20 transition-colors">
                      <span className="text-emerald-500 font-extrabold text-2xl leading-none">150M</span>
                      <span className="text-xs text-emerald-500 font-bold mt-2 uppercase tracking-wide">Reach</span>
                    </div>
                    <div className="h-28 bg-blue-500/10 rounded-2xl flex flex-col items-center justify-center p-2 text-center group hover:bg-blue-500/20 transition-colors">
                      <span className="text-blue-500 font-extrabold text-2xl leading-none">95%</span>
                      <span className="text-xs text-blue-500 font-bold mt-2 uppercase tracking-wide">ROI</span>
                    </div>
                     <div className="h-28 bg-slate-100 rounded-2xl flex flex-col items-center justify-center p-2 text-center group hover:bg-slate-200 transition-colors">
                      <span className="text-slate-600 font-extrabold text-2xl leading-none">12+</span>
                      <span className="text-xs text-slate-500 font-bold mt-2 uppercase tracking-wide">Awards</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Accent */}
              <motion.div 
                className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-tr from-emerald-500 to-blue-500 rounded-3xl -rotate-12 z-10 shadow-xl"
                animate={{ rotate: [-12, -8, -12] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
              
              <motion.div 
                className="absolute -top-10 -left-10 w-20 h-20 bg-slate-900 rounded-full flex items-center justify-center z-30 shadow-2xl"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <Zap className="w-10 h-10 text-white" />
              </motion.div>

            </motion.div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
