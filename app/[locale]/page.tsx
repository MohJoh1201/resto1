"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Testimonials from "@/components/Testimonials";
import OnlineOrdering from "@/components/OnlineOrdering";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const floatAnimation = {
  animate: {
    y: [0, -15, 0],
    rotate: [0, 5, 0],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut" as const,
    },
  },
};

const floatAnimationReverse = {
  animate: {
    y: [0, 15, 0],
    rotate: [0, -5, 0],
    transition: {
      duration: 7,
      repeat: Infinity,
      ease: "easeInOut" as const,
    },
  },
};

export default function Home() {
  const locale = useLocale();
  const t = useTranslations("hero");
  const tFeatures = useTranslations("features");
  const tCta = useTranslations("cta");
  const tCommon = useTranslations("common");

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069&auto=format&fit=crop"
            alt="Delicious Greek souvlaki and Mediterranean food"
            fill
            className="object-cover"
            priority
            quality={90}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
        </div>

        {/* Floating Decorative Elements */}
        <motion.div
          variants={floatAnimation}
          animate="animate"
          className="absolute top-32 left-8 md:left-16 opacity-20 pointer-events-none"
        >
          <svg width="120" height="120" viewBox="0 0 100 100" className="text-olive">
            <ellipse cx="50" cy="25" rx="8" ry="15" fill="currentColor" transform="rotate(-30 50 25)" />
            <ellipse cx="35" cy="40" rx="8" ry="15" fill="currentColor" transform="rotate(-50 35 40)" />
            <ellipse cx="65" cy="40" rx="8" ry="15" fill="currentColor" transform="rotate(50 65 40)" />
            <ellipse cx="30" cy="60" rx="8" ry="15" fill="currentColor" transform="rotate(-60 30 60)" />
            <ellipse cx="70" cy="60" rx="8" ry="15" fill="currentColor" transform="rotate(60 70 60)" />
            <path d="M50 20 Q50 50 50 90" stroke="currentColor" strokeWidth="3" fill="none" />
          </svg>
        </motion.div>

        <motion.div
          variants={floatAnimationReverse}
          animate="animate"
          className="absolute bottom-32 right-8 md:right-16 opacity-20 pointer-events-none"
        >
          <svg width="100" height="100" viewBox="0 0 100 100" className="text-warmwhite">
            <ellipse cx="50" cy="25" rx="6" ry="12" fill="currentColor" transform="rotate(30 50 25)" />
            <ellipse cx="35" cy="40" rx="6" ry="12" fill="currentColor" transform="rotate(50 35 40)" />
            <ellipse cx="65" cy="40" rx="6" ry="12" fill="currentColor" transform="rotate(-50 65 40)" />
            <ellipse cx="30" cy="60" rx="6" ry="12" fill="currentColor" transform="rotate(60 30 60)" />
            <ellipse cx="70" cy="60" rx="6" ry="12" fill="currentColor" transform="rotate(-60 70 60)" />
            <path d="M50 20 Q50 50 50 90" stroke="currentColor" strokeWidth="2" fill="none" />
          </svg>
        </motion.div>

        {/* Greek Key Pattern */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 0.1, x: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="absolute top-20 left-0 right-0 hidden md:block pointer-events-none"
        >
          <div className="flex justify-center">
            <svg width="400" height="30" viewBox="0 0 400 30" className="text-warmwhite">
              {[0, 40, 80, 120, 160, 200, 240, 280, 320, 360].map((x) => (
                <g key={x} transform={`translate(${x}, 0)`}>
                  <path
                    d="M0 15 L10 15 L10 5 L20 5 L20 15 L30 15 L30 25 L20 25 L20 15 L10 15 L10 25 L0 25 Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </g>
              ))}
            </svg>
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="initial"
            animate="animate"
            variants={stagger}
            className="max-w-4xl mx-auto"
          >
            {/* Rating Badge */}
            <motion.div
              variants={fadeInUp}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 mb-6"
            >
              <span className="text-yellow-400">⭐</span>
              <span className="text-warmwhite font-body font-medium">{t("rating")}</span>
              <span className="text-warmwhite/60">·</span>
              <span className="text-warmwhite/80 font-body text-sm">{t("reviews")}</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeInUp}
              transition={{ duration: 0.6 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-warmwhite mb-6 leading-tight"
            >
              <span className="block">{t("title")}</span>
              <span className="block text-olive">{t("titleHighlight")}</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={fadeInUp}
              transition={{ duration: 0.6 }}
              className="text-warmwhite/90 font-body text-lg sm:text-xl md:text-2xl mb-4 max-w-2xl mx-auto leading-relaxed"
            >
              {t("description")}
            </motion.p>

            {/* Location */}
            <motion.p
              variants={fadeInUp}
              transition={{ duration: 0.6 }}
              className="text-warmwhite/60 font-body text-sm sm:text-base mb-8 flex items-center justify-center gap-2"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              Groenplaats 30, Antwerp
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeInUp}
              transition={{ duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link href={`/${locale}/menu`}>
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(201, 98, 63, 0.3)" }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto bg-terracotta text-warmwhite px-8 py-4 rounded-full font-body font-semibold text-lg hover:bg-terracotta/90 transition-all duration-300 shadow-lg flex items-center gap-2"
                >
                  <span>🍽️</span>
                  {tCommon("viewMenu")}
                </motion.button>
              </Link>
              <Link href={`/${locale}/reservations`}>
                <motion.button
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.15)" }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto bg-white/10 backdrop-blur-sm border-2 border-warmwhite/50 text-warmwhite px-8 py-4 rounded-full font-body font-semibold text-lg hover:border-warmwhite transition-all duration-300 flex items-center gap-2"
                >
                  <span>📅</span>
                  {tCommon("bookTable")}
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Down Arrow */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
          onClick={() => {
            document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-warmwhite/60 font-body text-xs uppercase tracking-widest">
              {t("scrollDown")}
            </span>
            <div className="w-6 h-10 border-2 border-warmwhite/40 rounded-full flex justify-center p-2">
              <motion.div
                animate={{ y: [0, 8, 0], opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                className="w-1.5 h-1.5 bg-warmwhite/70 rounded-full"
              />
            </div>
            <svg
              className="w-4 h-4 text-warmwhite/40"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 sm:py-28 bg-warmwhite">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-terracotta font-body text-sm uppercase tracking-widest">
              {tFeatures("subtitle")}
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-mediterranean mt-4">
              {tFeatures("title")}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {[
              {
                icon: "🍖",
                title: tFeatures("authentic.title"),
                description: tFeatures("authentic.description"),
              },
              {
                icon: "🌿",
                title: tFeatures("fresh.title"),
                description: tFeatures("fresh.description"),
              },
              {
                icon: "🛵",
                title: tFeatures("fast.title"),
                description: tFeatures("fast.description"),
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <span className="text-5xl mb-6 block">{feature.icon}</span>
                <h3 className="text-xl sm:text-2xl font-heading font-semibold text-mediterranean mb-4">
                  {feature.title}
                </h3>
                <p className="text-mediterranean/70 font-body leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <Testimonials />

      {/* Online Ordering Section */}
      <OnlineOrdering />

      {/* CTA Section */}
      <section className="py-20 sm:py-28 bg-olive/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-mediterranean rounded-3xl p-8 sm:p-12 lg:p-16 text-center"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-warmwhite mb-6">
              {tCta("title")}
            </h2>
            <p className="text-warmwhite/80 font-body text-lg sm:text-xl max-w-2xl mx-auto mb-8">
              {tCta("description")}
            </p>
            <Link href={`/${locale}/reservations`}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-terracotta text-warmwhite px-10 py-4 rounded-full font-body font-medium text-lg hover:bg-terracotta-600 transition-colors duration-200 shadow-lg"
              >
                {tCta("button")}
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
