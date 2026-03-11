"use client";

import React from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";

const Footer: React.FC = () => {
  const locale = useLocale();
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");

  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { href: `/${locale}`, label: tNav("home") },
    { href: `/${locale}/menu`, label: tNav("menu") },
    { href: `/${locale}/gallery`, label: tNav("gallery") },
    { href: `/${locale}/reservations`, label: tNav("reservations") },
    { href: `/${locale}/contact`, label: tNav("contact") },
  ];

  return (
    <footer className="bg-mediterranean text-warmwhite">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Brand Column */}
            <div className="lg:col-span-1">
              <Link href={`/${locale}`} className="inline-block mb-4">
                <span className="text-2xl font-heading font-bold text-warmwhite">
                  Persefon <span className="text-xl">🇬🇷</span>
                </span>
              </Link>
              <p className="font-body text-warmwhite/70 text-sm leading-relaxed mb-6">
                {t("description")}
              </p>
              {/* Social Links */}
              <div className="flex gap-4">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-warmwhite/10 rounded-full flex items-center justify-center hover:bg-warmwhite/20 transition-colors"
                  aria-label="Facebook"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.77 7.46H14.5v-1.9c0-.9.6-1.1 1-1.1h3V.5h-4.33C10.24.5 9.5 3.44 9.5 5.32v2.15h-3v4h3v12h5v-12h3.85l.42-4z" />
                  </svg>
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-warmwhite/10 rounded-full flex items-center justify-center hover:bg-warmwhite/20 transition-colors"
                  aria-label="Instagram"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-heading font-semibold text-lg mb-4">{t("quickLinks")}</h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="font-body text-warmwhite/70 hover:text-warmwhite transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Visit Us */}
            <div>
              <h4 className="font-heading font-semibold text-lg mb-4">{t("visitUs")}</h4>
              <address className="not-italic">
                <p className="font-body text-warmwhite/70 text-sm mb-2">
                  Groenplaats 30
                </p>
                <p className="font-body text-warmwhite/70 text-sm mb-4">
                  2000 Antwerp, Belgium
                </p>
                <a
                  href="tel:+32492224145"
                  className="font-body text-warmwhite hover:text-olive transition-colors text-sm block mb-2"
                >
                  +32 492 22 41 45
                </a>
                <a
                  href="mailto:info@persefon.be"
                  className="font-body text-warmwhite/70 hover:text-warmwhite transition-colors text-sm"
                >
                  info@persefon.be
                </a>
              </address>
            </div>

            {/* Opening Hours */}
            <div>
              <h4 className="font-heading font-semibold text-lg mb-4">{t("hours")}</h4>
              <ul className="space-y-2 font-body text-sm">
                <li className="flex justify-between text-warmwhite/70">
                  <span>Mon - Thu</span>
                  <span>11:00 - 22:00</span>
                </li>
                <li className="flex justify-between text-warmwhite/70">
                  <span>Fri - Sat</span>
                  <span>11:00 - 23:00</span>
                </li>
                <li className="flex justify-between text-warmwhite/70">
                  <span>Sunday</span>
                  <span>12:00 - 21:00</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-warmwhite/10 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="font-body text-warmwhite/50 text-sm">
              © {currentYear} Persefon. {t("rights")}
            </p>
            <p className="font-body text-warmwhite/50 text-sm flex items-center gap-1">
              {t("madeWith")} <span className="text-red-400">❤</span> in Antwerp
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
