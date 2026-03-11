"use client";

import React from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

export default function OnlineOrdering() {
  const t = useTranslations("ordering");

  const deliveryPlatforms = [
    {
      name: t("takeaway.name"),
      logoColor: "#FF8000",
      bgColor: "bg-[#FF8000]",
      hoverBg: "hover:bg-[#e67300]",
      deliveryTime: t("takeaway.time"),
      minOrder: t("takeaway.min"),
      link: "https://www.takeaway.com/be-en/menu/greek-souvlaki-by-persefon",
      description: t("takeaway.description"),
    },
    {
      name: t("ubereats.name"),
      logoColor: "#000000",
      bgColor: "bg-black",
      hoverBg: "hover:bg-gray-800",
      deliveryTime: t("ubereats.time"),
      minOrder: t("ubereats.min"),
      link: "https://www.ubereats.com",
      description: t("ubereats.description"),
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-mediterranean relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="currentColor" className="text-white" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-10 left-10 text-5xl opacity-30 hidden sm:block"
      >
        🥙
      </motion.div>
      <motion.div
        animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 right-10 text-5xl opacity-30 hidden sm:block"
      >
        🍗
      </motion.div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-2 mb-6"
          >
            <span className="text-2xl">🛵</span>
            <span className="font-body text-warmwhite font-medium">{t("badge")}</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-warmwhite mb-4">
            {t("title")}
          </h2>
          <p className="text-warmwhite/80 font-body text-lg sm:text-xl max-w-2xl mx-auto">
            {t("description", { minutes: "20" })}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
          {deliveryPlatforms.map((platform, index) => (
            <motion.a
              key={platform.name}
              href={platform.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="block bg-white rounded-2xl p-6 sm:p-8 shadow-xl hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="flex items-center justify-between mb-6">
                <span
                  className="text-xs font-body font-medium px-3 py-1 rounded-full"
                  style={{ backgroundColor: `${platform.logoColor}15`, color: platform.logoColor }}
                >
                  {platform.description}
                </span>
                <svg className="w-5 h-5 text-mediterranean/40 group-hover:text-mediterranean group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </div>

              <div className="mb-6">
                <svg className="w-full h-12" viewBox="0 0 200 50" fill="currentColor">
                  <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" className="font-bold text-2xl" fill={platform.logoColor}>
                    {platform.name}
                  </text>
                </svg>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-warmwhite rounded-xl p-4 text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <svg className="w-4 h-4 text-mediterranean/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="font-body text-xs text-mediterranean/60">{t("delivery")}</span>
                  </div>
                  <span className="font-heading font-bold text-mediterranean">{platform.deliveryTime}</span>
                </div>
                <div className="bg-warmwhite rounded-xl p-4 text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <svg className="w-4 h-4 text-mediterranean/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <span className="font-body text-xs text-mediterranean/60">{t("minOrder")}</span>
                  </div>
                  <span className="font-heading font-bold text-mediterranean">{platform.minOrder}</span>
                </div>
              </div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`${platform.bgColor} ${platform.hoverBg} text-white py-4 rounded-xl font-body font-semibold text-center transition-colors flex items-center justify-center gap-2`}
              >
                <span>Order Now</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </motion.div>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <div className="inline-flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-warmwhite/70 font-body text-sm">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-olive" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>{t("freeDelivery")}</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-olive" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>{t("freshIngredients")}</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-olive" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>{t("ecoPack")}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
