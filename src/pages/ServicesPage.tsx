import { Services } from "../components/sections/Services";
import { FAQ } from "../components/sections/FAQ";
import { Process } from "../components/sections/Process";
import { Contact } from "../components/sections/Contact";

export function ServicesPage() {
  return (
    <>
      <div className="pt-32 pb-16 bg-slate-50 text-center">
        <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight">Our Services</h1>
        <p className="mt-6 text-xl text-slate-500 max-w-2xl mx-auto">Comprehensive digital marketing, public relations, and growth strategies for modern brands.</p>
      </div>
      <Services />
      <Process />
      <FAQ />
      <Contact />
    </>
  );
}
