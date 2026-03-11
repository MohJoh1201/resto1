"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import { useCart } from "@/lib/CartContext";

export default function CartSidebar() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, clearCart, totalItems, totalPrice } = useCart();
  const t = useTranslations("cart");

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 z-50"
            onClick={closeCart}
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-warmwhite z-50 shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-mediterranean/10">
              <div>
                <h2 className="font-heading text-2xl font-bold text-mediterranean">{t("title")}</h2>
                <p className="font-body text-sm text-mediterranean/60">
                  {totalItems} {totalItems === 1 ? t("item") : t("items")}
                </p>
              </div>
              <button
                onClick={closeCart}
                className="w-10 h-10 rounded-full bg-mediterranean/10 flex items-center justify-center hover:bg-mediterranean/20 transition-colors"
                aria-label="Close cart"
              >
                <svg className="w-5 h-5 text-mediterranean" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <div className="w-24 h-24 bg-olive/20 rounded-full flex items-center justify-center mb-4">
                    <svg className="w-12 h-12 text-olive" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-mediterranean mb-2">{t("empty.title")}</h3>
                  <p className="font-body text-mediterranean/60 mb-6">{t("empty.description")}</p>
                  <button
                    onClick={closeCart}
                    className="bg-terracotta text-warmwhite px-6 py-3 rounded-full font-body font-medium hover:bg-terracotta-600 transition-colors"
                  >
                    {t("empty.browseMenu")}
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 100 }}
                      className="bg-white rounded-xl p-4 shadow-sm"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="font-heading font-semibold text-mediterranean">{item.name}</h4>
                          <p className="font-body text-sm text-mediterranean/60">{item.category}</p>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-mediterranean/40 hover:text-red-500 transition-colors"
                          aria-label={`Remove ${item.name}`}
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 bg-warmwhite rounded-full px-2 py-1">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 rounded-full bg-mediterranean/10 flex items-center justify-center hover:bg-mediterranean/20 transition-colors"
                          >
                            <svg className="w-4 h-4 text-mediterranean" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                            </svg>
                          </button>
                          <span className="font-body font-semibold text-mediterranean w-6 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 rounded-full bg-mediterranean/10 flex items-center justify-center hover:bg-mediterranean/20 transition-colors"
                          >
                            <svg className="w-4 h-4 text-mediterranean" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                          </button>
                        </div>
                        <span className="font-heading font-bold text-terracotta text-lg">€{(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    </motion.div>
                  ))}
                  <button
                    onClick={clearCart}
                    className="w-full text-center font-body text-sm text-mediterranean/50 hover:text-red-500 transition-colors py-2"
                  >
                    {t("clearAll")}
                  </button>
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t border-mediterranean/10 bg-white">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-body text-mediterranean/60">{t("subtotal")}</span>
                  <span className="font-heading font-bold text-2xl text-mediterranean">€{totalPrice.toFixed(2)}</span>
                </div>
                <div className="space-y-3">
                  <a
                    href="https://www.takeaway.com/be-en/menu/greek-souvlaki-by-persefon"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full bg-[#FF8000] text-white py-4 rounded-xl font-body font-semibold hover:bg-[#e67300] transition-colors"
                  >
                    <span>{t("orderTakeaway")}</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                  <a
                    href="https://www.ubereats.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full bg-black text-white py-4 rounded-xl font-body font-semibold hover:bg-gray-800 transition-colors"
                  >
                    <span>{t("orderUber")}</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
                <p className="font-body text-xs text-mediterranean/50 text-center mt-4">{t("completeOrder")}</p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
