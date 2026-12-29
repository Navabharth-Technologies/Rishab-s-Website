import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CalendarCheck, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "#top", id: "top" },
  { label: "Services", href: "#services", id: "services" },
  { label: "Specialist", href: "#specialist", id: "specialist" },
  { label: "Info", href: "#info", id: "info" },
  { label: "Gallery", href: "#gallery", id: "gallery" },
  { label: "Testimonials", href: "#testimonials", id: "testimonials" },
  { label: "FAQ", href: "#faq", id: "faq" },
  { label: "Location", href: "#contact", id: "contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState("top");

  useEffect(() => {
    const onScroll = () => {
      const scrollPos = window.scrollY + 140;
      let currentId = NAV_LINKS[0].id;
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPos) {
          currentId = link.id;
        }
      }
      setActiveId(currentId);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 right-0 left-0 z-50 border-b border-[#0084FF]/30 bg-gradient-to-r from-[#0D0D8C] via-[#131396] to-[#0D0D8C] py-3.5 shadow-lg shadow-[#0D0D8C]/20"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          aria-label="Rishab Physiotherapy & Rehabilitation Home"
          className="inline-flex items-center gap-3"
        >
          <svg viewBox="0 0 120 120" className="h-10 w-10 shrink-0 rounded-xl bg-white p-1">
            <circle cx="73" cy="24" r="11.5" fill="#0D0D8C" />
            <path
              d="M25 32 C44 26, 62 31, 71 45 C63 48, 56 54, 56 60 C55 46, 44 36, 25 32 Z"
              fill="#0D0D8C"
            />
            <path
              d="M54 78 C68 65, 86 64, 88 79 C89 90, 77 104, 67 110 C74 96, 77 84, 71 79 C65 75, 58 78, 54 78 Z"
              fill="#0D0D8C"
            />
            <path
              d="M20 112 C38 92, 54 68, 72 52 C85 40, 95 31, 102 22 C96 42, 82 57, 65 71 C49 84, 34 100, 20 112 Z"
              fill="#0084FF"
            />
          </svg>
          <div className="flex flex-col leading-none">
            <span className="font-display text-xl font-extrabold tracking-tight text-white sm:text-2xl">
              RISHAB
            </span>
            <span className="mt-0.5 text-[10px] font-bold tracking-[0.14em] text-[#38BDF8] uppercase sm:text-[11px]">
              Physiotherapy &amp; Rehabilitation
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1 text-sm font-semibold transition-colors ${
                  isActive
                    ? "text-[#38BDF8]"
                    : "text-slate-100 hover:text-[#38BDF8]"
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="navActiveIndicator"
                    className="absolute right-0 -bottom-1 left-0 h-0.5 rounded-full bg-[#38BDF8]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#0084FF] px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-black/20 transition-all hover:scale-[1.02] hover:bg-[#38BDF8] hover:text-[#0D0D8C]"
          >
            <CalendarCheck className="h-4 w-4" />
            <span>Book Session</span>
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/10 p-2 text-white lg:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-white/10 bg-[#0D0D8C] px-4 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2 text-sm font-semibold ${
                    isActive
                      ? "bg-[#0084FF]/30 text-[#38BDF8]"
                      : "text-white hover:bg-white/10"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#0084FF] px-5 py-2.5 text-sm font-bold text-white"
            >
              <CalendarCheck className="h-4 w-4" />
              <span>Book Session</span>
            </a>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
