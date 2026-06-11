import { Container } from "../ui/Container";
import { Link } from "react-router-dom";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-white border-t border-slate-100 pb-10 pt-16 z-10 w-full relative">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h4 className="font-bold text-slate-900 mb-4">Company</h4>
            <ul className="space-y-3 text-sm font-medium text-slate-500">
              <li><Link to="/about" className="hover:text-blue-600 transition-colors">About Us</Link></li>
              <li><Link to="/careers" className="hover:text-blue-600 transition-colors">Careers</Link></li>
              <li><Link to="/contact" className="hover:text-blue-600 transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 mb-4">Expertise</h4>
            <ul className="space-y-3 text-sm font-medium text-slate-500">
              <li><Link to="/services" className="hover:text-blue-600 transition-colors">Social Media Strategy</Link></li>
              <li><Link to="/services" className="hover:text-blue-600 transition-colors">Public Relations</Link></li>
              <li><Link to="/services" className="hover:text-blue-600 transition-colors">Performance Marketing</Link></li>
              <li><Link to="/services" className="hover:text-blue-600 transition-colors">Influencer Network</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 mb-4">Work</h4>
            <ul className="space-y-3 text-sm font-medium text-slate-500">
              <li><Link to="/portfolio" className="hover:text-blue-600 transition-colors">Case Studies</Link></li>
              <li><Link to="/portfolio" className="hover:text-blue-600 transition-colors">Client Testimonials</Link></li>
              <li><Link to="/portfolio" className="hover:text-blue-600 transition-colors">Awards</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 mb-4">Connect</h4>
            <ul className="space-y-3 text-sm font-medium text-slate-500">
              <li><a href="#" className="hover:text-blue-600 transition-colors">LinkedIn</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Twitter / X</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Instagram</a></li>
            </ul>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8 mb-16 px-4 py-10 bg-slate-50 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-emerald-500 shrink-0">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-1">Influencer Hub</h4>
              <p className="text-xs text-slate-500 leading-tight">Global network of top-tier content creators.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-blue-500 shrink-0">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.167a2.405 2.405 0 011.536-3.14l6.028-1.536V5.882zM11 5.882c0-.822.633-1.492 1.417-1.492.784 0 1.417.67 1.417 1.492v13.358c0 .822-.633 1.492-1.417 1.492-.784 0-1.417-.67-1.417-1.492V5.882z"></path></svg>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-1">Public Relations</h4>
              <p className="text-xs text-slate-500 leading-tight">Authority building via premium news outlets.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-amber-500 shrink-0">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-1">Performance Ads</h4>
              <p className="text-xs text-slate-500 leading-tight">Meta & Google ads focused on high ROAS.</p>
            </div>
          </div>
          <div className="flex items-center lg:justify-end gap-3 lg:border-l lg:border-slate-200 lg:pl-8">
            <div className="lg:text-right">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Trust By</p>
              <div className="flex gap-3 mt-1 grayscale opacity-40">
                 <div className="w-6 h-6 bg-slate-300 rounded-sm"></div>
                 <div className="w-6 h-6 bg-slate-300 rounded-sm"></div>
                 <div className="w-6 h-6 bg-slate-300 rounded-sm"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-slate-500 font-medium">
          <p>&copy; {new Date().getFullYear()} Shomaan Production. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-900 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Terms of Service</a>
            <button 
              onClick={scrollToTop}
              className="px-4 py-2 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors text-slate-900 ml-4 font-bold flex items-center gap-2"
            >
              Back to Top
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
}
