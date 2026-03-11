"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/lib/CartContext";

export default function FloatingCartButton() {
  const { totalItems, toggleCart, totalPrice } = useCart();

  return (
    <AnimatePresence>
      {totalItems > 0 && (
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleCart}
          className="fixed bottom-6 right-6 z-40 bg-terracotta text-warmwhite rounded-full shadow-2xl flex items-center gap-3 pl-5 pr-6 py-4 hover:bg-terracotta-600 transition-colors"
        >
          {/* Cart Icon */}
          <div className="relative">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            {/* Badge */}
            <motion.span
              key={totalItems}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-2 -right-2 w-5 h-5 bg-mediterranean text-warmwhite text-xs font-bold rounded-full flex items-center justify-center"
            >
              {totalItems}
            </motion.span>
          </div>

          {/* Price */}
          <span className="font-body font-semibold">
            €{totalPrice.toFixed(2)}
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
