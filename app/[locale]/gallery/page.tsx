"use client";

import React, { useState, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useTranslations } from "next-intl";

// Gallery images data
const galleryImages = [
  { id: 1, src: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=800&h=1000&fit=crop", alt: "Greek Gyro Pita", captionKey: "gyroPita", category: "food", height: "tall" },
  { id: 2, src: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&h=600&fit=crop", alt: "Grilled Souvlaki", captionKey: "souvlaki", category: "food", height: "normal" },
  { id: 3, src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=1000&fit=crop", alt: "Restaurant Interior", captionKey: "interior", category: "restaurant", height: "tall" },
  { id: 4, src: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=600&fit=crop", alt: "Mixed Grill Platter", captionKey: "mixedGrill", category: "food", height: "normal" },
  { id: 5, src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=800&fit=crop", alt: "Fine Dining Setup", captionKey: "tableSetting", category: "restaurant", height: "normal" },
  { id: 6, src: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&h=1000&fit=crop", alt: "Greek Salad", captionKey: "greekSalad", category: "food", height: "tall" },
  { id: 7, src: "https://images.unsplash.com/photo-1530554764233-e79e16c91d08?w=800&h=600&fit=crop", alt: "Private Event", captionKey: "privateEvents", category: "events", height: "normal" },
  { id: 8, src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=800&fit=crop", alt: "Food Spread", captionKey: "mediterraneanFeast", category: "food", height: "normal" },
  { id: 9, src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&h=1000&fit=crop", alt: "Restaurant Terrace", captionKey: "terrace", category: "restaurant", height: "tall" },
  { id: 10, src: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&h=600&fit=crop", alt: "Grilled Fish", captionKey: "grilledFish", category: "food", height: "normal" },
  { id: 11, src: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=800&h=800&fit=crop", alt: "Celebration Event", captionKey: "celebrations", category: "events", height: "normal" },
  { id: 12, src: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=800&h=600&fit=crop", alt: "Tzatziki Dip", captionKey: "tzatziki", category: "food", height: "normal" },
  { id: 13, src: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&h=1000&fit=crop", alt: "Restaurant Bar", captionKey: "bar", category: "restaurant", height: "tall" },
  { id: 14, src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=600&fit=crop", alt: "Wedding Reception", captionKey: "wedding", category: "events", height: "normal" },
  { id: 15, src: "https://images.unsplash.com/photo-1532636875304-0c89119571d3?w=800&h=800&fit=crop", alt: "Chicken Souvlaki", captionKey: "chickenSkewers", category: "food", height: "normal" },
];

// Individual gallery item component
function GalleryItem({ image, caption, categoryLabel, onClick }: { 
  image: typeof galleryImages[0]; 
  caption: string;
  categoryLabel: string;
  onClick: () => void;
}) {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`relative overflow-hidden rounded-2xl cursor-pointer group ${image.height === "tall" ? "row-span-2" : ""}`}
      onClick={onClick}
    >
      <div className={`relative w-full ${image.height === "tall" ? "h-[500px] md:h-[600px]" : "h-[250px] md:h-[300px]"}`}>
        <Image src={image.src} alt={image.alt} fill className="object-cover transition-transform duration-700 group-hover:scale-110" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <p className="text-warmwhite font-heading font-semibold text-lg">{caption}</p>
          <span className="text-warmwhite/70 font-body text-sm capitalize">{categoryLabel}</span>
        </div>
        <div className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <svg className="w-5 h-5 text-warmwhite" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
          </svg>
        </div>
      </div>
    </motion.div>
  );
}

// Lightbox component
function Lightbox({ images, currentIndex, onClose, onPrev, onNext, captions }: {
  images: typeof galleryImages;
  currentIndex: number;
  captions: Record<string, string>;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const currentImage = images[currentIndex];

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [onClose, onPrev, onNext]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center" onClick={onClose}>
      <button onClick={onClose} className="absolute top-4 right-4 z-10 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center transition-colors" aria-label="Close">
        <svg className="w-6 h-6 text-warmwhite" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
      </button>
      <button onClick={(e) => { e.stopPropagation(); onPrev(); }} className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center transition-colors" aria-label="Previous">
        <svg className="w-6 h-6 text-warmwhite" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
      </button>
      <button onClick={(e) => { e.stopPropagation(); onNext(); }} className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center transition-colors" aria-label="Next">
        <svg className="w-6 h-6 text-warmwhite" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
      </button>
      <motion.div key={currentImage.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.3 }} className="relative max-w-5xl max-h-[80vh] w-full mx-4" onClick={(e) => e.stopPropagation()}>
        <div className="relative w-full h-[70vh]">
          <Image src={currentImage.src} alt={currentImage.alt} fill className="object-contain" sizes="100vw" priority />
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-center">
          <p className="text-warmwhite font-heading font-semibold text-xl">{captions[currentImage.captionKey]}</p>
          <p className="text-warmwhite/60 font-body text-sm mt-2">{currentIndex + 1} / {images.length}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const t = useTranslations("gallery");

  const categories = [
    { id: "all", label: t("filters.all"), icon: "🖼️" },
    { id: "food", label: t("filters.food"), icon: "🍽️" },
    { id: "restaurant", label: t("filters.restaurant"), icon: "🏠" },
    { id: "events", label: t("filters.events"), icon: "🎉" },
  ];

  const categoryLabels: Record<string, string> = {
    food: t("filters.food"),
    restaurant: t("filters.restaurant"),
    events: t("filters.events"),
  };

  const captions: Record<string, string> = {
    gyroPita: t("captions.gyroPita"),
    souvlaki: t("captions.souvlaki"),
    interior: t("captions.interior"),
    mixedGrill: t("captions.mixedGrill"),
    tableSetting: t("captions.tableSetting"),
    greekSalad: t("captions.greekSalad"),
    privateEvents: t("captions.privateEvents"),
    mediterraneanFeast: t("captions.mediterraneanFeast"),
    terrace: t("captions.terrace"),
    grilledFish: t("captions.grilledFish"),
    celebrations: t("captions.celebrations"),
    tzatziki: t("captions.tzatziki"),
    bar: t("captions.bar"),
    wedding: t("captions.wedding"),
    chickenSkewers: t("captions.chickenSkewers"),
  };

  const filteredImages = activeFilter === "all" ? galleryImages : galleryImages.filter((img) => img.category === activeFilter);

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  }, []);

  const closeLightbox = useCallback(() => setLightboxOpen(false), []);
  const prevImage = useCallback(() => setLightboxIndex((prev) => (prev === 0 ? filteredImages.length - 1 : prev - 1)), [filteredImages.length]);
  const nextImage = useCallback(() => setLightboxIndex((prev) => (prev === filteredImages.length - 1 ? 0 : prev + 1)), [filteredImages.length]);

  return (
    <main className="min-h-screen bg-warmwhite">
      {/* Hero Section */}
      <section className="relative h-[35vh] min-h-[280px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&h=600&fit=crop" alt="Restaurant ambiance" fill className="object-cover" priority />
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

      {/* Gallery Section */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
            {categories.map((category) => (
              <motion.button key={category.id} onClick={() => setActiveFilter(category.id)} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                className={`px-4 sm:px-6 py-3 rounded-full font-body font-medium text-sm sm:text-base transition-all duration-300 ${
                  activeFilter === category.id ? "bg-terracotta text-warmwhite shadow-lg" : "bg-white text-mediterranean hover:bg-mediterranean/5 border border-mediterranean/10"
                }`}>
                <span className="mr-2">{category.icon}</span>
                {category.label}
              </motion.button>
            ))}
          </div>

          {/* Gallery Grid */}
          <AnimatePresence mode="wait">
            <motion.div key={activeFilter} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 auto-rows-auto">
              {filteredImages.map((image, index) => (
                <GalleryItem key={image.id} image={image} caption={captions[image.captionKey]} categoryLabel={categoryLabels[image.category]} onClick={() => openLightbox(index)} />
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Stats Section */}
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}
            className="mt-16 bg-gradient-to-r from-mediterranean via-mediterranean/95 to-mediterranean rounded-3xl p-8 sm:p-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { number: "2019", label: t("stats.since") },
                { number: "10K+", label: t("stats.customers") },
                { number: "50+", label: t("stats.dishes") },
                { number: "4.4★", label: t("stats.rating") },
              ].map((stat, index) => (
                <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: index * 0.1 }} viewport={{ once: true }}>
                  <p className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-warmwhite mb-2">{stat.number}</p>
                  <p className="text-warmwhite/70 font-body text-sm sm:text-base">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && <Lightbox images={filteredImages} currentIndex={lightboxIndex} captions={captions} onClose={closeLightbox} onPrev={prevImage} onNext={nextImage} />}
      </AnimatePresence>
    </main>
  );
}
