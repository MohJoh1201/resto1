"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import LanguageSwitcher from "./LanguageSwitcher";

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const locale = useLocale();
  const t = useTranslations("nav");
  const tCommon = useTranslations("common");

  const navLinks = [
    { href: `/${locale}`, label: t("home") },
    { href: `/${locale}/menu`, label: t("menu") },
    { href: `/${locale}/gallery`, label: t("gallery") },
    { href: `/${locale}/reservations`, label: t("reservations") },
    { href: `/${locale}/contact`, label: t("contact") },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const isActiveLink = (href: string) => {
    if (href === `/${locale}`) {
      return pathname === `/${locale}` || pathname === `/${locale}/`;
    }
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white shadow-md"
          : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href={`/${locale}`} className="flex items-center space-x-2">
            <motion.span
              className={`text-2xl sm:text-3xl font-heading font-bold transition-colors duration-300 ${
                isScrolled ? "text-mediterranean" : "text-warmwhite"
              }`}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              Persefon <span className="text-xl">🇬🇷</span>
            </motion.span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative font-body font-medium transition-colors duration-200 group ${
                  isActiveLink(link.href)
                    ? "text-terracotta"
                    : isScrolled
                    ? "text-mediterranean hover:text-terracotta"
                    : "text-warmwhite hover:text-olive"
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-terracotta transition-all duration-200 ${
                    isActiveLink(link.href) ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            ))}
            
            {/* Language Switcher */}
            <LanguageSwitcher />
            
            <motion.a
              href="https://www.takeaway.com/be-en/menu/greek-souvlaki-by-persefon"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-terracotta text-warmwhite px-6 py-2.5 rounded-full font-body font-semibold hover:bg-terracotta/90 transition-colors duration-200 shadow-md hover:shadow-lg"
            >
              {tCommon("orderNow")}
            </motion.a>
          </div>

          {/* Mobile: Language Switcher + Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
            <LanguageSwitcher />
            
            <button
              className={`p-2 transition-colors duration-300 ${
                isScrolled ? "text-mediterranean" : "text-warmwhite"
              }`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              <motion.div
                animate={isMobileMenuOpen ? "open" : "closed"}
                className="w-6 h-6 flex flex-col justify-center items-center"
              >
                <motion.span
                  variants={{
                    closed: { rotate: 0, y: 0 },
                    open: { rotate: 45, y: 6 },
                  }}
                  className={`block h-0.5 w-6 rounded-full transition-colors ${
                    isScrolled ? "bg-mediterranean" : "bg-warmwhite"
                  }`}
                />
                <motion.span
                  variants={{
                    closed: { opacity: 1 },
                    open: { opacity: 0 },
                  }}
                  className={`block h-0.5 w-6 rounded-full my-1.5 transition-colors ${
                    isScrolled ? "bg-mediterranean" : "bg-warmwhite"
                  }`}
                />
                <motion.span
                  variants={{
                    closed: { rotate: 0, y: 0 },
                    open: { rotate: -45, y: -6 },
                  }}
                  className={`block h-0.5 w-6 rounded-full transition-colors ${
                    isScrolled ? "bg-mediterranean" : "bg-warmwhite"
                  }`}
                />
              </motion.div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="lg:hidden overflow-hidden"
            >
              <motion.div
                initial={{ y: -20 }}
                animate={{ y: 0 }}
                exit={{ y: -20 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="bg-white rounded-b-2xl shadow-lg border-t border-gray-100"
              >
                <div className="px-4 py-6 space-y-1">
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05, duration: 0.2 }}
                    >
                      <Link
                        href={link.href}
                        className={`block py-3 px-4 text-lg font-body font-medium rounded-lg transition-all duration-200 ${
                          isActiveLink(link.href)
                            ? "text-terracotta bg-terracotta/10"
                            : "text-mediterranean hover:text-terracotta hover:bg-warmwhite"
                        }`}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  ))}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.2 }}
                    className="pt-4"
                  >
                    <a
                      href="https://www.takeaway.com/be-en/menu/greek-souvlaki-by-persefon"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full bg-terracotta text-warmwhite text-center px-6 py-3.5 rounded-full font-body font-semibold hover:bg-terracotta/90 transition-colors duration-200 shadow-md"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      🛵 {tCommon("orderNow")}
                    </a>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Navbar;
