import { Contact } from "../components/sections/Contact";
import { FAQ } from "../components/sections/FAQ";

export function ContactPage() {
  return (
    <>
      <div className="pt-32 pb-16 bg-slate-50 text-center">
        <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight">Contact Us</h1>
        <p className="mt-6 text-xl text-slate-500 max-w-2xl mx-auto">Get in touch with our team to discuss your next big project and see how we can help you scale.</p>
      </div>
      <Contact />
      <FAQ />
    </>
  );
}
