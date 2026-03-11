"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";

// Star rating component
function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-5 h-5 ${
            star <= rating ? "text-yellow-400" : "text-gray-300"
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

// Review card component
function ReviewCard({ review }: { review: { id: number; name: string; rating: number; text: string; date: string; avatar: string } }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 h-full flex flex-col">
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-terracotta to-terracotta/80 flex items-center justify-center text-warmwhite font-heading font-bold text-sm flex-shrink-0">
          {review.avatar}
        </div>
        <div className="flex-grow">
          <h4 className="font-heading font-semibold text-mediterranean">
            {review.name}
          </h4>
          <StarRating rating={review.rating} />
        </div>
        <svg className="w-6 h-6 flex-shrink-0" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
        </svg>
      </div>
      <p className="font-body text-mediterranean/80 leading-relaxed flex-grow">
        &ldquo;{review.text}&rdquo;
      </p>
      <p className="font-body text-sm text-mediterranean/50 mt-4">
        {review.date}
      </p>
    </div>
  );
}

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const t = useTranslations("testimonials");

  const reviews = [
    { id: 1, name: t("reviews.1.name"), rating: 5, text: t("reviews.1.text"), date: t("reviews.1.date"), avatar: "TV" },
    { id: 2, name: t("reviews.2.name"), rating: 5, text: t("reviews.2.text"), date: t("reviews.2.date"), avatar: "SM" },
    { id: 3, name: t("reviews.3.name"), rating: 5, text: t("reviews.3.text"), date: t("reviews.3.date"), avatar: "PD" },
    { id: 4, name: t("reviews.4.name"), rating: 5, text: t("reviews.4.text"), date: t("reviews.4.date"), avatar: "EK" },
    { id: 5, name: t("reviews.5.name"), rating: 5, text: t("reviews.5.text"), date: t("reviews.5.date"), avatar: "MB" },
  ];

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused, reviews.length]);

  const getVisibleReviews = () => {
    const visible = [];
    for (let i = 0; i < 3; i++) {
      const index = (currentIndex + i) % reviews.length;
      visible.push({ ...reviews[index], position: i });
    }
    return visible;
  };

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-warmwhite to-olive/10 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-terracotta font-body text-sm uppercase tracking-widest">
            {t("subtitle")}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-mediterranean mt-4 mb-6">
            {t("title")}
          </h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 bg-white rounded-full px-6 py-3 shadow-lg"
          >
            <span className="text-2xl">⭐</span>
            <div className="text-left">
              <span className="font-heading font-bold text-2xl text-mediterranean">4.4</span>
              <span className="text-mediterranean/60 font-body text-lg">/5</span>
            </div>
            <div className="w-px h-8 bg-mediterranean/20" />
            <div className="text-left">
              <p className="font-body font-semibold text-mediterranean">568</p>
              <p className="font-body text-xs text-mediterranean/60">{t("googleReviews")}</p>
            </div>
          </motion.div>
        </motion.div>

        <div className="relative" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)}>
          <div className="hidden md:grid md:grid-cols-3 gap-6 lg:gap-8">
            <AnimatePresence mode="popLayout">
              {getVisibleReviews().map((review) => (
                <motion.div
                  key={`${review.id}-${review.position}`}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                >
                  <ReviewCard review={review} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="md:hidden relative h-[280px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0"
              >
                <ReviewCard review={reviews[currentIndex]} />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex ? "bg-terracotta w-8" : "bg-mediterranean/20 hover:bg-mediterranean/40"
                }`}
                aria-label={`Go to review ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={() => setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1))}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-12 w-10 h-10 bg-white rounded-full shadow-lg items-center justify-center text-mediterranean hover:bg-warmwhite transition-colors hidden sm:flex"
            aria-label="Previous review"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={() => setCurrentIndex((prev) => (prev + 1) % reviews.length)}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-12 w-10 h-10 bg-white rounded-full shadow-lg items-center justify-center text-mediterranean hover:bg-warmwhite transition-colors hidden sm:flex"
            aria-label="Next review"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.a
            href="https://www.google.com/maps/place/Groenplaats+30,+2000+Antwerpen,+Belgium"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 bg-mediterranean text-warmwhite px-8 py-4 rounded-full font-body font-semibold text-lg hover:bg-mediterranean/90 transition-colors shadow-lg"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
            </svg>
            {t("leaveReview")}
          </motion.a>
          <p className="font-body text-sm text-mediterranean/60 mt-3">{t("feedbackHelps")}</p>
        </motion.div>
      </div>
    </section>
  );
}
