import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import { cn } from "../../lib/utils";
import { Button } from "../ui/Button";

const NAV_LINKS = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Insights", path: "/insights" },
  { name: "Contact", path: "/contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-white/10 backdrop-blur-md bg-[#050505]/80",
          isScrolled ? "py-4" : "py-6"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-[#C9A227] flex items-center justify-center font-bold text-black text-lg">M</div>
            <span className="text-xl font-bold tracking-[0.2em] uppercase text-white hidden sm:block">Mmako Inc.</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-sm font-medium tracking-wide uppercase transition-colors duration-200",
                  location.pathname === link.path
                    ? "text-white border-b border-[#C9A227] pb-1"
                    : "text-zinc-400 hover:text-white"
                )}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center space-x-10">
            <Link to="/contact">
              <Button variant="primary" size="sm">
                Book Consultation
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#050505] flex flex-col pt-24 px-6 pb-10"
          >
            <button
              className="absolute top-6 right-6 text-white p-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X className="w-8 h-8" />
            </button>
            <nav className="flex flex-col gap-6 text-2xl font-serif mt-12 pb-12 border-b border-white/10">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    "transition-colors uppercase tracking-wider font-sans text-sm",
                    location.pathname === link.path
                      ? "text-[#C9A227]"
                      : "text-zinc-500 hover:text-white"
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </nav>
            <div className="mt-8">
              <p className="text-zinc-600 text-xs tracking-widest uppercase font-bold mb-4">Get in touch</p>
              <div className="flex flex-col gap-3">
                <a href="mailto:contact@mmakoinc.co.za" className="text-white hover:text-[#C9A227] transition-colors">contact@mmakoinc.co.za</a>
                <a href="tel:+27110000000" className="text-white hover:text-[#C9A227] transition-colors">+27 11 000 0000</a>
              </div>
            </div>
            <div className="mt-auto">
              <Link to="/contact" className="w-full block">
                <Button className="w-full" variant="secondary" size="lg">
                  Book Consultation
                </Button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
