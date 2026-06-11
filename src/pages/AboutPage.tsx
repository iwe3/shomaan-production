import { About } from "../components/sections/About";
import { WhyChooseUs } from "../components/sections/WhyChooseUs";
import { Process } from "../components/sections/Process";
import { Careers } from "../components/sections/Careers";

export function AboutPage() {
  return (
    <>
      <div className="pt-32 pb-16 bg-slate-50 text-center">
        <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight">About Shomaan</h1>
        <p className="mt-6 text-xl text-slate-500 max-w-2xl mx-auto">Discover our story, methodology, and the team driving elite digital marketing strategies.</p>
      </div>
      <About />
      <Process />
      <WhyChooseUs />
      <Careers />
    </>
  );
}
