import { Careers } from "../components/sections/Careers";

export function CareersPage() {
  return (
    <>
      <div className="pt-32 pb-16 bg-slate-50 text-center">
        <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight">Careers</h1>
        <p className="mt-6 text-xl text-slate-500 max-w-2xl mx-auto">Join the elite rank of marketers, creatives, and strategists at Shomaan Production.</p>
      </div>
      <Careers />
    </>
  );
}
