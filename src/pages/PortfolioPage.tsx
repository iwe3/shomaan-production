import { Portfolio } from "../components/sections/Portfolio";
import { Testimonials } from "../components/sections/Testimonials";

export function PortfolioPage() {
  return (
    <>
      <div className="pt-32 pb-16 bg-slate-50 text-center">
        <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight">Our Portfolio</h1>
        <p className="mt-6 text-xl text-slate-500 max-w-2xl mx-auto">Explore some of our most successful campaigns, digital transformations, and growth case studies.</p>
      </div>
      <Portfolio />
      <Testimonials />
    </>
  );
}
