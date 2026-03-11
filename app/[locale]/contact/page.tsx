"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
};

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.1 } },
};

export default function ContactPage() {
  const t = useTranslations("contact");
  const locale = useLocale();

  const contactInfo = [
    { icon: "📍", title: t("info.address.title"), content: "Groenplaats 30", subtitle: "2000 Antwerpen, Belgium", link: "https://www.google.com/maps/dir/?api=1&destination=Groenplaats+30,+2000+Antwerp,+Belgium", linkText: t("info.address.link") },
    { icon: "📞", title: t("info.phone.title"), content: "+32 492 22 41 45", subtitle: t("info.phone.subtitle"), link: "tel:+32492224145", linkText: t("info.phone.link") },
    { icon: "🕐", title: t("info.hours.title"), content: t("info.hours.content"), subtitle: t("info.hours.subtitle"), link: null, linkText: null },
    { icon: "🚇", title: t("info.transport.title"), content: t("info.transport.content"), subtitle: t("info.transport.subtitle"), link: "https://www.delijn.be", linkText: t("info.transport.link") },
  ];

  const socialLinks = [
    { name: "Facebook", icon: (<svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>), href: "https://facebook.com/persefon.antwerp", color: "bg-[#1877F2] hover:bg-[#166FE5]" },
  ];

  const orderingPlatforms = [
    { name: "Takeaway.com", icon: "🍽️", href: "https://www.takeaway.com/be-en/menu/greek-souvlaki-by-persefon", color: "bg-[#FF8000] hover:bg-[#E67300]", textColor: "text-white" },
    { name: "Uber Eats", icon: "🚗", href: "https://www.ubereats.com", color: "bg-black hover:bg-gray-900", textColor: "text-white" },
  ];

  return (
    <main className="min-h-screen bg-warmwhite">
      {/* Hero Section */}
      <section className="relative h-[35vh] min-h-[280px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&h=600&fit=crop" alt="Restaurant interior" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-b from-mediterranean/80 via-mediterranean/70 to-mediterranean/90" />
        </div>
        <div className="relative z-10 text-center px-4">
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="inline-block text-olive font-body text-sm uppercase tracking-widest mb-4">
            {t("subtitle")}
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold text-warmwhite mb-4">
            {t("title")}
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="text-warmwhite/80 font-body text-lg max-w-xl mx-auto">
            {t("description")}
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Map Section */}
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="order-2 lg:order-1">
              <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
                <div className="relative h-[400px] sm:h-[450px]">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2498.7936668440394!2d4.398741776940768!3d51.21989077175903!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c3f6f8d7a0e8f5%3A0x4b8e8f8c8e8e8e8e!2sGroenplaats%2030%2C%202000%20Antwerpen%2C%20Belgium!5e0!3m2!1sen!2sbe!4v1699999999999!5m2!1sen!2sbe"
                    width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-olive/20 rounded-full flex items-center justify-center flex-shrink-0"><span className="text-xl">📍</span></div>
                    <div>
                      <h3 className="font-heading font-bold text-mediterranean text-lg">Persefon Greek Restaurant</h3>
                      <p className="font-body text-mediterranean/70">Groenplaats 30, 2000 Antwerp</p>
                      <a href="https://www.google.com/maps/dir/?api=1&destination=Groenplaats+30,+2000+Antwerp,+Belgium" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-terracotta font-body font-medium mt-2 hover:underline">
                        {t("info.address.link")}
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Info */}
            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="order-1 lg:order-2">
              <motion.div variants={staggerContainer} initial="initial" whileInView="animate" viewport={{ once: true }} className="space-y-6">
                {contactInfo.map((item, index) => (
                  <motion.div key={item.title} variants={fadeInUp} transition={{ duration: 0.5, delay: index * 0.1 }} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-olive/20 rounded-full flex items-center justify-center flex-shrink-0"><span className="text-xl">{item.icon}</span></div>
                      <div className="flex-grow">
                        <h3 className="font-heading font-bold text-mediterranean text-lg mb-1">{item.title}</h3>
                        <p className="font-body text-mediterranean font-medium">{item.content}</p>
                        <p className="font-body text-mediterranean/60 text-sm">{item.subtitle}</p>
                        {item.link && (
                          <a href={item.link} target={item.link.startsWith("tel") ? undefined : "_blank"} rel={item.link.startsWith("tel") ? undefined : "noopener noreferrer"} className="inline-flex items-center gap-1 text-terracotta font-body font-medium text-sm mt-2 hover:underline">
                            {item.linkText}
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Social Links */}
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }} viewport={{ once: true }} className="mt-8">
                <h3 className="font-heading font-bold text-mediterranean text-lg mb-4">{t("followUs")}</h3>
                <div className="flex gap-3">
                  {socialLinks.map((social) => (
                    <a key={social.name} href={social.href} target="_blank" rel="noopener noreferrer" className={`${social.color} text-white w-12 h-12 rounded-full flex items-center justify-center transition-colors`} aria-label={social.name}>
                      {social.icon}
                    </a>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Order Online Section */}
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="mt-16 bg-gradient-to-r from-mediterranean via-mediterranean/95 to-mediterranean rounded-3xl p-8 sm:p-12 text-center">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-warmwhite mb-4">{t("orderOnline.title")}</h2>
            <p className="text-warmwhite/80 font-body mb-8 max-w-2xl mx-auto">{t("orderOnline.description")}</p>
            <div className="flex flex-wrap justify-center gap-4">
              {orderingPlatforms.map((platform) => (
                <motion.a key={platform.name} href={platform.href} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                  className={`${platform.color} ${platform.textColor} px-8 py-4 rounded-full font-body font-semibold text-lg transition-colors inline-flex items-center gap-2 shadow-lg`}>
                  <span>{platform.icon}</span>{platform.name}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Reserve Table CTA */}
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} viewport={{ once: true }} className="mt-8 bg-gradient-to-r from-terracotta via-terracotta to-terracotta/90 rounded-3xl p-8 sm:p-12 text-center">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-warmwhite mb-4">{t("reserve.title")}</h2>
            <p className="text-warmwhite/80 font-body mb-8 max-w-2xl mx-auto">{t("reserve.description")}</p>
            <Link href={`/${locale}/reservations`}>
              <motion.span whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-flex items-center gap-2 bg-warmwhite text-terracotta px-8 py-4 rounded-full font-body font-semibold text-lg hover:bg-warmwhite/90 transition-colors shadow-lg cursor-pointer">
                <span>📅</span>{t("reserve.button")}
              </motion.span>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
