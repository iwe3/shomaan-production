import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { ArrowUpRight } from "lucide-react";

const CATEGORIES = ["All", "Entertainment", "Corporate", "Technology", "Healthcare"];

const PROJECTS = [
  {
    id: 1,
    title: "Global Tech Summit Launch",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    metrics: "2.4M Reach"
  },
  {
    id: 2,
    title: "Aura Skincare Rebrand",
    category: "Healthcare",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    metrics: "+450% Sales"
  },
  {
    id: 3,
    title: "NextGen Banking App",
    category: "Corporate",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    metrics: "150k Installs"
  },
  {
    id: 4,
    title: "Summer Music Festival",
    category: "Entertainment",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    metrics: "Sold Out"
  },
  {
    id: 5,
    title: "MedTech Innovations PR",
    category: "Healthcare",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    metrics: "Tier 1 Media"
  },
  {
    id: 6,
    title: "Enterprise Solutions PR",
    category: "Corporate",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    metrics: "Global Coverage"
  }
];

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All" 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 bg-white relative">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <SectionHeading 
            subtitle="Case Studies"
            title="Work That Speaks For Itself."
            align="left"
            className="mb-0"
          />
          
          {/* Filters */}
          <div className="flex flex-wrap gap-2 pb-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat 
                    ? "bg-slate-900 text-white" 
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-3xl aspect-[4/3] mb-6 shadow-md shadow-slate-200">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-slate-900 shadow-xl translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <ArrowUpRight size={24} />
                    </div>
                  </div>
                  
                  {/* Floating Metric Badge */}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full font-bold text-sm text-slate-900 shadow-sm border border-white">
                    {project.metrics}
                  </div>
                </div>
                
                <div>
                  <p className="text-sm font-semibold text-blue-600 mb-2 uppercase tracking-wider">{project.category}</p>
                  <h3 className="text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {project.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </Container>
    </section>
  );
}
