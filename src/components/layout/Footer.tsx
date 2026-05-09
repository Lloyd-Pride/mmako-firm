import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#050505] pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <Link to="/" className="text-xl tracking-widest font-serif font-bold text-white uppercase flex items-center gap-2 mb-6">
              <div className="w-4 h-4 bg-[#C9A227] flex items-center justify-center text-black text-[10px] font-sans font-bold">M</div>
              Mmako Inc.
            </Link>
            <p className="text-zinc-500 max-w-sm leading-relaxed">
              A modern legal partner for businesses and individuals, focused on clarity, speed, and practical outcomes.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-xs">Navigation</h4>
            <ul className="flex flex-col gap-4 text-zinc-500 text-sm">
              <li><Link to="/" className="hover:text-[#C9A227] transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-[#C9A227] transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-[#C9A227] transition-colors">Services</Link></li>
              <li><Link to="/insights" className="hover:text-[#C9A227] transition-colors">Insights</Link></li>
              <li><Link to="/contact" className="hover:text-[#C9A227] transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-xs">Contact</h4>
            <ul className="flex flex-col gap-4 text-zinc-500 text-sm">
              <li>Johannesburg, South Africa</li>
              <li><a href="mailto:contact@mmakoinc.co.za" className="hover:text-[#C9A227] transition-colors flex items-center gap-2"><svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg> Email Us</a></li>
              <li><a href="tel:+27110000000" className="hover:text-[#C9A227] transition-colors flex items-center gap-2"><svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg> Phone Us</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-600 text-xs tracking-widest uppercase font-bold">
          <p>&copy; {new Date().getFullYear()} Mmako Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
