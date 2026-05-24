import React, { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { Paintbrush, Phone } from "lucide-react";
import LanguageSwitcher from "../components/LanguageSwitcher";

import brushBg from "../assets/header-bg.png"; // full background

const NavBar: React.FC = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navLinks = [
    { path: "/", labelKey: "nav.home" },
    { path: "/services", labelKey: "nav.services" },
    { path: "/blog", labelKey: "nav.blog" },
    { path: "/faq", labelKey: "nav.faq" },
    { path: "/contact", labelKey: "nav.contact" },
  ];

  return (
    <header
      className={`sticky top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "py-3 px-4 md:px-6 bg-transparent"
          : "py-4 px-6 md:px-12 bg-white/85 backdrop-blur-md border-b border-slate-100/50"
      }`}
    >
      {/* 🔹 Background Paint Stroke (only shown when not scrolled) */}
      <div
        className={`absolute inset-0 bg-cover bg-center transition-opacity duration-500 pointer-events-none -z-10 ${
          isScrolled ? "opacity-0" : "opacity-100"
        }`}
        style={{ backgroundImage: `url(${brushBg})` }}
      />

      {/* Navbar Wrapper */}
      <div
        className={`mx-auto flex items-center justify-between transition-all duration-500 relative z-10 ${
          isScrolled
            ? "max-w-5xl w-full bg-white/85 backdrop-blur-xl border border-purple-100/40 shadow-[0_12px_36px_rgba(124,58,237,0.06)] rounded-full px-6 py-2"
            : "max-w-7xl w-full"
        }`}
      >
        {/* Logo */}
        <NavLink to="/" className="flex items-center space-x-2 group">
          <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 shadow-md shadow-purple-500/20 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
            <Paintbrush className="w-5 h-5 text-white" />
            <div className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-yellow-400 border border-white animate-pulse" />
          </div>
          <h2 className="font-extrabold text-lg md:text-xl tracking-tight leading-none">
            <span className="bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
              {t("nav.logo.part1") || "PM"}
            </span>{" "}
            <span className="text-slate-800">{t("nav.logo.part2") || "Painters"}</span>
          </h2>
        </NavLink>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-1 bg-slate-100/50 backdrop-blur-sm p-1 rounded-full border border-slate-200/40">
          {navLinks.map((link, idx) => {
            const isActive = location.pathname === link.path;
            return (
              <NavLink
                key={link.path}
                to={link.path}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="relative text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full transition-colors duration-300 outline-none"
              >
                {/* Active Indicator */}
                {isActive && (
                  <motion.span
                    layoutId="active-pill"
                    className="absolute inset-0 bg-purple-600/10 border border-purple-200/50 rounded-full -z-10 shadow-sm"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}

                {/* Hover Indicator */}
                {hoveredIndex === idx && !isActive && (
                  <motion.span
                    layoutId="hover-pill"
                    className="absolute inset-0 bg-purple-500/5 rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}

                <span
                  className={`relative z-10 transition-colors duration-200 ${
                    isActive
                      ? "text-purple-700 font-extrabold"
                      : "text-slate-700 hover:text-purple-700"
                  }`}
                >
                  {t(link.labelKey)}
                </span>
              </NavLink>
            );
          })}
        </nav>

        {/* Right Section (Language Switcher + Call Now Button) */}
        <div className="hidden lg:flex items-center space-x-4">
          <LanguageSwitcher />
          <button
            onClick={() => window.location.href = "tel:+917823862225"}
            className="group relative overflow-hidden bg-gradient-to-r from-purple-600 via-purple-650 to-indigo-600 hover:from-purple-700 hover:to-indigo-750 text-white font-extrabold text-xs px-5 py-2.5 rounded-full shadow-[0_4px_14px_rgba(124,58,237,0.2)] hover:shadow-[0_6px_20px_rgba(124,58,237,0.3)] active:scale-95 transition-all duration-300 cursor-pointer flex items-center space-x-2"
          >
            <Phone className="w-3.5 h-3.5 text-purple-200 group-hover:text-white transition-colors" />
            <span>{t("nav.callNow") || "Call Now"}</span>
            <div className="btn-shine-overlay" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2.5 text-purple-600 focus:outline-none transition-all duration-200 hover:bg-purple-50 rounded-full cursor-pointer relative z-50"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <div className="w-5 h-4 flex flex-col justify-between items-center relative">
            <span
              className={`w-5 h-0.5 bg-current rounded-full transition-all duration-300 origin-center ${
                isMobileMenuOpen ? "rotate-45 translate-y-[7px]" : ""
              }`}
            />
            <span
              className={`w-5 h-0.5 bg-current rounded-full transition-all duration-300 ${
                isMobileMenuOpen ? "opacity-0 scale-x-0" : "opacity-100"
              }`}
            />
            <span
              className={`w-5 h-0.5 bg-current rounded-full transition-all duration-300 origin-center ${
                isMobileMenuOpen ? "-rotate-45 -translate-y-[7px]" : ""
              }`}
            />
          </div>
        </button>
      </div>

      {/* 🔹 Mobile Dropdown Menu with Framer Motion */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className={`lg:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-xl border-t border-purple-50 overflow-hidden shadow-2xl z-40`}
          >
            <div className="flex flex-col space-y-3 py-6 px-6">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05, duration: 0.25 }}
                >
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      `block py-3 px-5 text-sm font-bold uppercase tracking-wider rounded-xl transition-all duration-200 ${
                        isActive
                          ? "bg-purple-600/10 text-purple-700 border border-purple-200/50 shadow-sm font-extrabold"
                          : "text-slate-700 hover:text-purple-600 hover:bg-purple-50"
                      }`
                    }
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {t(link.labelKey)}
                  </NavLink>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.05, duration: 0.3 }}
                className="pt-5 border-t border-slate-100 flex items-center justify-between px-2"
              >
                <LanguageSwitcher />
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    window.location.href = "tel:+917823862225";
                  }}
                  className="group relative overflow-hidden bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold px-6 py-3 rounded-full text-xs uppercase tracking-wider shadow-md hover:shadow-lg active:scale-95 transition-all duration-300 cursor-pointer flex items-center space-x-2"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{t("nav.callNow") || "Call Now"}</span>
                  <div className="btn-shine-overlay" />
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default NavBar;
