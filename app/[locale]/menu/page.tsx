"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/lib/CartContext";
import { useTranslations } from "next-intl";

// Animation variants
const tabContentVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

const itemCardVariants = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  hover: { y: -5, boxShadow: "0 20px 40px rgba(26, 58, 92, 0.15)" },
};

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("pitas");
  const { addItem } = useCart();
  const t = useTranslations("menu");

  // Menu data with translations
  const menuCategories = [
    {
      id: "pitas",
      name: t("categories.pitas"),
      icon: "🌯",
      items: [
        {
          name: t("items.gyroPorkPita.name"),
          description: t("items.gyroPorkPita.description"),
          price: 9.50,
          image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400&h=300&fit=crop",
        },
        {
          name: t("items.chickenGyroPita.name"),
          description: t("items.chickenGyroPita.description"),
          price: 9.50,
          image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?w=400&h=300&fit=crop",
        },
        {
          name: t("items.lambPita.name"),
          description: t("items.lambPita.description"),
          price: 11.50,
          image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop",
        },
        {
          name: t("items.politikoBurger.name"),
          description: t("items.politikoBurger.description"),
          price: 12.00,
          image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
        },
      ],
    },
    {
      id: "souvlakia",
      name: t("categories.souvlakia"),
      icon: "🍢",
      items: [
        {
          name: t("items.porkSouvlaki.name"),
          description: t("items.porkSouvlaki.description"),
          price: 13.50,
          image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop",
        },
        {
          name: t("items.lambSkewers.name"),
          description: t("items.lambSkewers.description"),
          price: 15.50,
          image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400&h=300&fit=crop",
        },
        {
          name: t("items.chickenSouvlaki.name"),
          description: t("items.chickenSouvlaki.description"),
          price: 12.50,
          image: "https://images.unsplash.com/photo-1532636875304-0c89119571d3?w=400&h=300&fit=crop",
        },
      ],
    },
    {
      id: "mezze",
      name: t("categories.mezze"),
      icon: "🫒",
      items: [
        {
          name: t("items.tzatziki.name"),
          description: t("items.tzatziki.description"),
          price: 5.50,
          image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400&h=300&fit=crop",
        },
        {
          name: t("items.mixedGrillPlatter.name"),
          description: t("items.mixedGrillPlatter.description"),
          price: 24.00,
          image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop",
        },
        {
          name: t("items.grilledVegetables.name"),
          description: t("items.grilledVegetables.description"),
          price: 8.50,
          image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop",
        },
        {
          name: t("items.taramosalata.name"),
          description: t("items.taramosalata.description"),
          price: 6.00,
          image: "https://images.unsplash.com/photo-1541014741259-de529411b96a?w=400&h=300&fit=crop",
        },
      ],
    },
    {
      id: "salads",
      name: t("categories.salads"),
      icon: "🥗",
      items: [
        {
          name: t("items.greekSalad.name"),
          description: t("items.greekSalad.description"),
          price: 9.00,
          image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=300&fit=crop",
        },
        {
          name: t("items.sideSalad.name"),
          description: t("items.sideSalad.description"),
          price: 5.00,
          image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
        },
      ],
    },
    {
      id: "drinks",
      name: t("categories.drinks"),
      icon: "🍷",
      items: [
        {
          name: t("items.retsina.name"),
          description: t("items.retsina.description"),
          price: 6.00,
          image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&h=300&fit=crop",
        },
        {
          name: t("items.ouzo.name"),
          description: t("items.ouzo.description"),
          price: 5.00,
          image: "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=400&h=300&fit=crop",
        },
        {
          name: t("items.freddoCappuccino.name"),
          description: t("items.freddoCappuccino.description"),
          price: 4.50,
          image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop",
        },
        {
          name: t("items.beer.name"),
          description: t("items.beer.description"),
          price: 4.00,
          image: "https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=400&h=300&fit=crop",
        },
        {
          name: t("items.tea.name"),
          description: t("items.tea.description"),
          price: 3.50,
          image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=300&fit=crop",
        },
      ],
    },
    {
      id: "desserts",
      name: t("categories.desserts"),
      icon: "🍰",
      items: [
        {
          name: t("items.karidopita.name"),
          description: t("items.karidopita.description"),
          price: 7.00,
          image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=400&h=300&fit=crop",
        },
      ],
    },
  ];

  const currentCategory = menuCategories.find((cat) => cat.id === activeCategory);

  const handleAddToCart = (item: { name: string; price: number; description: string }) => {
    addItem({
      id: `${activeCategory}-${item.name.toLowerCase().replace(/\s+/g, '-')}`,
      name: item.name,
      price: item.price,
      category: currentCategory?.name || 'Menu',
    });
  };

  return (
    <main className="min-h-screen bg-warmwhite">
      {/* Hero Banner */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920&h=600&fit=crop"
            alt="Greek food spread"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-mediterranean/80 via-mediterranean/70 to-mediterranean/90" />
        </div>
        
        <div className="relative z-10 text-center px-4">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block text-olive font-body text-sm uppercase tracking-widest mb-4"
          >
            {t("subtitle")}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold text-warmwhite mb-4"
          >
            {t("title")}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-warmwhite/80 font-body text-lg max-w-xl mx-auto"
          >
            {t("description")}
          </motion.p>
        </div>
      </section>

      {/* Menu Content */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Tabs */}
          <div className="mb-12">
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
              {menuCategories.map((category) => (
                <motion.button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`relative px-4 sm:px-6 py-3 rounded-full font-body font-medium text-sm sm:text-base transition-all duration-300 ${
                    activeCategory === category.id
                      ? "bg-terracotta text-warmwhite shadow-lg"
                      : "bg-white text-mediterranean hover:bg-mediterranean/5 border border-mediterranean/10"
                  }`}
                >
                  <span className="mr-2">{category.icon}</span>
                  {category.name}
                  {activeCategory === category.id && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-terracotta rounded-full -z-10"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Menu Items Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              variants={tabContentVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.3 }}
            >
              {/* Category Header */}
              <div className="text-center mb-10">
                <span className="text-5xl mb-4 block">{currentCategory?.icon}</span>
                <h2 className="text-3xl sm:text-4xl font-heading font-bold text-mediterranean">
                  {currentCategory?.name}
                </h2>
              </div>

              {/* Items Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
                {currentCategory?.items.map((item, index) => (
                  <motion.div
                    key={item.name}
                    variants={itemCardVariants}
                    initial="initial"
                    animate="animate"
                    whileHover="hover"
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="bg-white rounded-2xl overflow-hidden shadow-md border border-mediterranean/5 flex flex-col"
                  >
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover transition-transform duration-500 hover:scale-110"
                      />
                      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                        <span className="font-heading font-bold text-terracotta">
                          €{item.price.toFixed(2)}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5 flex flex-col flex-grow">
                      <h3 className="font-heading font-semibold text-xl text-mediterranean mb-2">
                        {item.name}
                      </h3>
                      <p className="text-mediterranean/60 font-body text-sm leading-relaxed mb-4 flex-grow">
                        {item.description}
                      </p>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleAddToCart(item)}
                        className="w-full bg-mediterranean text-warmwhite py-3 rounded-xl font-body font-semibold text-sm hover:bg-mediterranean/90 transition-colors duration-200 flex items-center justify-center gap-2"
                      >
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                          />
                        </svg>
                        {t("addToOrder")}
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Order Info Banner */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-16 bg-gradient-to-r from-olive/20 via-olive/10 to-olive/20 rounded-3xl p-8 sm:p-12 text-center"
          >
            <h3 className="text-2xl sm:text-3xl font-heading font-bold text-mediterranean mb-4">
              🛵 {t("orderBanner.title")}
            </h3>
            <p className="text-mediterranean/70 font-body mb-6 max-w-2xl mx-auto">
              {t("orderBanner.description")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="https://www.takeaway.com/be-en/menu/greek-souvlaki-by-persefon"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-2 bg-terracotta text-warmwhite px-8 py-4 rounded-full font-body font-semibold hover:bg-terracotta/90 transition-colors shadow-lg"
              >
                <span>🍽️</span>
                {t("orderBanner.orderTakeaway")}
              </motion.a>
              <motion.a
                href="tel:+32492224145"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-2 bg-mediterranean text-warmwhite px-8 py-4 rounded-full font-body font-semibold hover:bg-mediterranean/90 transition-colors shadow-lg"
              >
                <span>📞</span>
                {t("orderBanner.callToOrder")}
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
