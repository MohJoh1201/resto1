"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTranslations } from "next-intl";

// Time slots from 12:00 to 22:00
const timeSlots = [
  "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
  "15:00", "15:30", "16:00", "16:30", "17:00", "17:30",
  "18:00", "18:30", "19:00", "19:30", "20:00", "20:30",
  "21:00", "21:30", "22:00",
];

// Guest options 1-20
const guestOptions = Array.from({ length: 20 }, (_, i) => i + 1);

// Confetti animation component
function SuccessAnimation() {
  const olives = Array.from({ length: 20 }, (_, i) => ({
    id: i, x: Math.random() * 100, delay: Math.random() * 0.5,
    duration: 2 + Math.random() * 2, rotation: Math.random() * 360,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {olives.map((olive) => (
        <motion.div key={olive.id}
          initial={{ y: -50, x: `${olive.x}vw`, opacity: 1, rotate: 0 }}
          animate={{ y: "110vh", rotate: olive.rotation, opacity: [1, 1, 0] }}
          transition={{ duration: olive.duration, delay: olive.delay, ease: "linear" }}
          className="absolute">
          {olive.id % 3 === 0 ? (
            <svg width="40" height="40" viewBox="0 0 100 100" className="text-olive">
              <ellipse cx="50" cy="30" rx="8" ry="15" fill="currentColor" transform="rotate(-20 50 30)" />
              <ellipse cx="35" cy="50" rx="8" ry="15" fill="currentColor" transform="rotate(-40 35 50)" />
              <ellipse cx="65" cy="50" rx="8" ry="15" fill="currentColor" transform="rotate(40 65 50)" />
              <path d="M50 20 Q50 50 50 80" stroke="currentColor" strokeWidth="3" fill="none" />
            </svg>
          ) : olive.id % 3 === 1 ? (
            <svg width="30" height="30" viewBox="0 0 30 30" className="text-terracotta">
              <path d="M5 15 L10 15 L10 5 L20 5 L20 15 L25 15" fill="none" stroke="currentColor" strokeWidth="3" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 20 20" className="text-olive">
              <ellipse cx="10" cy="10" rx="8" ry="6" fill="currentColor" />
            </svg>
          )}
        </motion.div>
      ))}
    </div>
  );
}

export default function ReservationsPage() {
  const t = useTranslations("reservations");
  
  // Form validation schema with translations
  const reservationSchema = z.object({
    name: z.string().min(2, t("form.errors.nameMin")),
    email: z.string().email(t("form.errors.emailInvalid")),
    phone: z.string().min(8, t("form.errors.phoneInvalid")).regex(/^[+]?[\d\s-()]+$/, t("form.errors.phoneInvalid")),
    date: z.string().min(1, t("form.errors.dateRequired")),
    time: z.string().min(1, t("form.errors.timeRequired")),
    guests: z.string().min(1, t("form.errors.guestsRequired")),
    specialRequests: z.string().optional(),
  });

  type ReservationFormData = z.infer<typeof reservationSchema>;

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [reservationDetails, setReservationDetails] = useState<{
    name: string; date: string; time: string; guests: string;
  } | null>(null);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<ReservationFormData>({
    resolver: zodResolver(reservationSchema),
  });

  const today = new Date().toISOString().split("T")[0];

  const onSubmit = async (data: ReservationFormData) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/reservation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (result.success) {
        setReservationDetails({
          name: data.name,
          date: new Date(data.date).toLocaleDateString("en-GB", {
            weekday: "long", year: "numeric", month: "long", day: "numeric",
          }),
          time: data.time,
          guests: data.guests,
        });
        setIsSuccess(true);
        reset();
      } else {
        alert(result.error || t("form.errors.failed"));
      }
    } catch {
      alert(t("form.errors.failed"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const openingHours = [
    { days: t("hours.weekdays"), hours: "11:00 – 22:00" },
    { days: t("hours.weekends"), hours: "11:00 – 23:00" },
  ];

  return (
    <main className="min-h-screen bg-warmwhite">
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[320px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&h=600&fit=crop" alt="Restaurant dining" fill className="object-cover" priority />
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
      <section className="py-12 sm:py-16 lg:py-20 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Form Section */}
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="lg:col-span-3">
              <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-8 lg:p-10">
                <AnimatePresence mode="wait">
                  {!isSuccess ? (
                    <motion.form key="form" initial={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                      <div className="text-center mb-8">
                        <h2 className="text-2xl sm:text-3xl font-heading font-bold text-mediterranean mb-2">{t("form.title")}</h2>
                        <p className="text-mediterranean/60 font-body">{t("form.subtitle")}</p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {/* Name */}
                        <div className="sm:col-span-2">
                          <label className="block text-sm font-body font-medium text-mediterranean mb-2">{t("form.name")} *</label>
                          <input {...register("name")} type="text" placeholder={t("form.namePlaceholder")}
                            className={`w-full px-4 py-3 rounded-xl border ${errors.name ? "border-red-400 focus:ring-red-400" : "border-mediterranean/20 focus:ring-olive"} focus:outline-none focus:ring-2 font-body bg-warmwhite transition-all`} />
                          {errors.name && <p className="mt-1 text-sm text-red-500 font-body">{errors.name.message}</p>}
                        </div>

                        {/* Email */}
                        <div>
                          <label className="block text-sm font-body font-medium text-mediterranean mb-2">{t("form.email")} *</label>
                          <input {...register("email")} type="email" placeholder={t("form.emailPlaceholder")}
                            className={`w-full px-4 py-3 rounded-xl border ${errors.email ? "border-red-400 focus:ring-red-400" : "border-mediterranean/20 focus:ring-olive"} focus:outline-none focus:ring-2 font-body bg-warmwhite transition-all`} />
                          {errors.email && <p className="mt-1 text-sm text-red-500 font-body">{errors.email.message}</p>}
                        </div>

                        {/* Phone */}
                        <div>
                          <label className="block text-sm font-body font-medium text-mediterranean mb-2">{t("form.phone")} *</label>
                          <input {...register("phone")} type="tel" placeholder={t("form.phonePlaceholder")}
                            className={`w-full px-4 py-3 rounded-xl border ${errors.phone ? "border-red-400 focus:ring-red-400" : "border-mediterranean/20 focus:ring-olive"} focus:outline-none focus:ring-2 font-body bg-warmwhite transition-all`} />
                          {errors.phone && <p className="mt-1 text-sm text-red-500 font-body">{errors.phone.message}</p>}
                        </div>

                        {/* Date */}
                        <div>
                          <label className="block text-sm font-body font-medium text-mediterranean mb-2">{t("form.date")} *</label>
                          <input {...register("date")} type="date" min={today}
                            className={`w-full px-4 py-3 rounded-xl border ${errors.date ? "border-red-400 focus:ring-red-400" : "border-mediterranean/20 focus:ring-olive"} focus:outline-none focus:ring-2 font-body bg-warmwhite transition-all`} />
                          {errors.date && <p className="mt-1 text-sm text-red-500 font-body">{errors.date.message}</p>}
                        </div>

                        {/* Time */}
                        <div>
                          <label className="block text-sm font-body font-medium text-mediterranean mb-2">{t("form.time")} *</label>
                          <select {...register("time")}
                            className={`w-full px-4 py-3 rounded-xl border ${errors.time ? "border-red-400 focus:ring-red-400" : "border-mediterranean/20 focus:ring-olive"} focus:outline-none focus:ring-2 font-body bg-warmwhite transition-all`}>
                            <option value="">{t("form.timePlaceholder")}</option>
                            {timeSlots.map((slot) => (<option key={slot} value={slot}>{slot}</option>))}
                          </select>
                          {errors.time && <p className="mt-1 text-sm text-red-500 font-body">{errors.time.message}</p>}
                        </div>

                        {/* Guests */}
                        <div>
                          <label className="block text-sm font-body font-medium text-mediterranean mb-2">{t("form.guests")} *</label>
                          <select {...register("guests")}
                            className={`w-full px-4 py-3 rounded-xl border ${errors.guests ? "border-red-400 focus:ring-red-400" : "border-mediterranean/20 focus:ring-olive"} focus:outline-none focus:ring-2 font-body bg-warmwhite transition-all`}>
                            <option value="">{t("form.guestsPlaceholder")}</option>
                            {guestOptions.map((num) => (<option key={num} value={num}>{num} {num === 1 ? t("form.guest") : t("form.guestsLabel")}</option>))}
                          </select>
                          {errors.guests && <p className="mt-1 text-sm text-red-500 font-body">{errors.guests.message}</p>}
                        </div>

                        {/* Special Requests */}
                        <div className="sm:col-span-2">
                          <label className="block text-sm font-body font-medium text-mediterranean mb-2">{t("form.specialRequests")}</label>
                          <textarea {...register("specialRequests")} rows={4} placeholder={t("form.specialRequestsPlaceholder")}
                            className="w-full px-4 py-3 rounded-xl border border-mediterranean/20 focus:outline-none focus:ring-2 focus:ring-olive font-body bg-warmwhite transition-all resize-none" />
                        </div>
                      </div>

                      <motion.button type="submit" disabled={isSubmitting} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                        className="w-full bg-terracotta text-warmwhite py-4 rounded-xl font-body font-semibold text-lg hover:bg-terracotta/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg">
                        {isSubmitting ? (<><span className="w-5 h-5 border-2 border-warmwhite/30 border-t-warmwhite rounded-full animate-spin" />{t("form.submitting")}</>) : (<><span>📅</span>{t("form.submit")}</>)}
                      </motion.button>

                      <p className="text-center text-sm text-mediterranean/50 font-body">{t("form.confirmationNote")}</p>
                    </motion.form>
                  ) : (
                    <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
                      <SuccessAnimation />
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", damping: 10, delay: 0.2 }} className="w-24 h-24 bg-olive/20 rounded-full flex items-center justify-center mx-auto mb-6">
                        <span className="text-5xl">🎉</span>
                      </motion.div>
                      <h3 className="text-2xl sm:text-3xl font-heading font-bold text-mediterranean mb-4">{t("success.title")}</h3>
                      <p className="text-mediterranean/70 font-body mb-6">{t("success.message")}</p>
                      {reservationDetails && (
                        <div className="bg-warmwhite rounded-2xl p-6 mb-8 max-w-sm mx-auto">
                          <div className="space-y-3 text-left">
                            <div className="flex justify-between"><span className="text-mediterranean/60 font-body">{t("form.name")}:</span><span className="font-body font-semibold text-mediterranean">{reservationDetails.name}</span></div>
                            <div className="flex justify-between"><span className="text-mediterranean/60 font-body">{t("form.date")}:</span><span className="font-body font-semibold text-mediterranean">{reservationDetails.date}</span></div>
                            <div className="flex justify-between"><span className="text-mediterranean/60 font-body">{t("form.time")}:</span><span className="font-body font-semibold text-mediterranean">{reservationDetails.time}</span></div>
                            <div className="flex justify-between"><span className="text-mediterranean/60 font-body">{t("form.guests")}:</span><span className="font-body font-semibold text-mediterranean">{reservationDetails.guests}</span></div>
                          </div>
                        </div>
                      )}
                      <motion.button onClick={() => setIsSuccess(false)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                        className="bg-mediterranean text-warmwhite px-8 py-3 rounded-full font-body font-semibold hover:bg-mediterranean/90 transition-colors">
                        {t("success.newReservation")}
                      </motion.button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Info Sidebar */}
            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }} viewport={{ once: true }} className="lg:col-span-2 space-y-6">
              {/* Location Card */}
              <div className="bg-white rounded-3xl shadow-xl p-6 overflow-hidden">
                <div className="relative h-48 -mx-6 -mt-6 mb-6">
                  <Image src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=300&fit=crop" alt="Restaurant" fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
                </div>
                <h3 className="text-xl font-heading font-bold text-mediterranean mb-4 flex items-center gap-2"><span>📍</span>{t("location.title")}</h3>
                <p className="font-body text-mediterranean/70 mb-2">Groenplaats 30</p>
                <p className="font-body text-mediterranean/70 mb-4">2000 Antwerp, Belgium</p>
                <a href="https://www.google.com/maps/dir/?api=1&destination=Groenplaats+30,+2000+Antwerp,+Belgium" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-terracotta font-body font-medium hover:underline">
                  {t("location.getDirections")}
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                </a>
              </div>

              {/* Opening Hours Card */}
              <div className="bg-mediterranean rounded-3xl shadow-xl p-6 text-warmwhite">
                <h3 className="text-xl font-heading font-bold mb-4 flex items-center gap-2"><span>🕐</span>{t("hours.title")}</h3>
                <div className="space-y-3">
                  {openingHours.map((schedule) => (
                    <div key={schedule.days} className="flex justify-between items-center">
                      <span className="font-body text-warmwhite/70">{schedule.days}</span>
                      <span className="font-body font-semibold">{schedule.hours}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-4 border-t border-warmwhite/20">
                  <p className="font-body text-sm text-warmwhite/70">{t("hours.note")}</p>
                </div>
              </div>

              {/* Contact Card */}
              <div className="bg-olive/10 rounded-3xl p-6">
                <h3 className="text-xl font-heading font-bold text-mediterranean mb-4 flex items-center gap-2"><span>📞</span>{t("contact.title")}</h3>
                <p className="font-body text-mediterranean/70 mb-4">{t("contact.description")}</p>
                <a href="tel:+32492224145" className="inline-flex items-center gap-2 bg-mediterranean text-warmwhite px-6 py-3 rounded-full font-body font-semibold hover:bg-mediterranean/90 transition-colors">
                  <span>📱</span>+32 492 22 41 45
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
