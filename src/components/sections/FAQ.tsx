import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "../ui/Container";
import { Plus, Minus } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";

const FAQS = [
  {
    q: "What makes your agency different?",
    a: "We combine deep analytical rigor with high-end creative execution. We don't just hunt for vanity metrics; we build scalable digital ecosystems focused entirely on your return on investment."
  },
  {
    q: "Do you work with startups or enterprise brands?",
    a: "We partner with ambitious brands across the spectrum. From funded tech startups looking to scale aggressively to established enterprise companies needing digital transformation."
  },
  {
    q: "How do you measure campaign success?",
    a: "Success metrics are defined during the discovery phase and align directly with your business goals—whether that's qualified lead generation, direct revenue growth, or verified brand sentiment improvement."
  },
  {
    q: "What is your pricing structure?",
    a: "We offer customized retainers based on the scope, scale, and complexity of your requirements. Contact us for a precise discovery consultation and tailored proposal."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-slate-50">
      <Container>
        <SectionHeading 
          title="Frequently Asked Questions." 
        />
        
        <div className="max-w-3xl mx-auto">
          {FAQS.map((faq, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="mb-4"
            >
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-6 bg-white rounded-2xl border border-slate-200 hover:border-blue-500 transition-colors text-left font-bold text-lg text-slate-900 group"
              >
                {faq.q}
                <div className={`shrink-0 ml-4 p-2 rounded-full transition-colors ${openIndex === i ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 group-hover:bg-blue-50'}`}>
                  {openIndex === i ? <Minus size={20} /> : <Plus size={20} />}
                </div>
              </button>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-slate-600 bg-white border border-t-0 border-slate-200 rounded-b-2xl -mt-4 relative z-0">
                      <div className="pt-8 border-t border-slate-100">
                        {faq.a}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
