import { motion } from "framer-motion";
import { Share2, Megaphone, ShieldCheck, HeartHandshake, MousePointerClick, BarChart3, ArrowRight } from "lucide-react";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";

const SERVICES = [
  {
    icon: <Share2 className="w-8 h-8 text-blue-500" />,
    title: "Social Media Management",
    description: "End-to-end management of your social channels. We create engaging content, manage communities, and drive meaningful interactions.",
    color: "bg-blue-50 border-blue-100"
  },
  {
    icon: <Megaphone className="w-8 h-8 text-emerald-500" />,
    title: "Social Amplification",
    description: "Scale your message rapidly. We use strategic amplification techniques to ensure your content reaches its maximum potential audience.",
    color: "bg-emerald-50 border-emerald-100"
  },
  {
    icon: <HeartHandshake className="w-8 h-8 text-purple-500" />,
    title: "Public Relations",
    description: "Shape public perception and build trust. We secure high-impact media placements and manage your brand narrative effectively.",
    color: "bg-purple-50 border-purple-100"
  },
  {
    icon: <Users className="w-8 h-8 text-pink-500" />,
    title: "Influencer Marketing",
    description: "Connect with authentic voices. We pair your brand with the right creators to drive targeted awareness and verifiable conversions.",
    color: "bg-pink-50 border-pink-100"
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-amber-500" />,
    title: "Reputation Management",
    description: "Protect your brand equity. We monitor, address, and improve your online reputation across search engines and social platforms.",
    color: "bg-amber-50 border-amber-100"
  },
  {
    icon: <MousePointerClick className="w-8 h-8 text-indigo-500" />,
    title: "Digital Advertising",
    description: "ROI-focused performance marketing. Our data-driven ad campaigns deliver measurable growth across Facebook, Google, and beyond.",
    color: "bg-indigo-50 border-indigo-100"
  }
];

// Reusable icon fix since Users isn't imported from lucide-react in array definition above. Let's fix that inline or use something else.
import { Users } from "lucide-react";

export function Services() {
  return (
    <section id="services" className="py-24 bg-slate-50 relative">
      {/* Decorative background blob */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-100/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />

      <Container className="relative z-10">
        <SectionHeading 
          subtitle="Our Expertise"
          title="Digital Solutions Crafted for Elite Brands."
          className="mb-20"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className={`group p-8 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden`}
            >
              {/* Hover gradient background */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-transparent to-${service.color.split('-')[1]}-50/50`} />
              
              <div className="relative z-10">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 border ${service.color}`}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-600 mb-8 leading-relaxed">
                  {service.description}
                </p>
                <a href="#contact" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                  Learn More <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
