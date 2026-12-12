import React from "react";
import { motion } from "framer-motion";
import type { TranslationKey } from "~/lib/i18n";
import { staggerContainer, staggerItem, viewportConfig } from "~/lib/animations";
import { PhotoSlot } from "./PhotoSlot";

interface CleaningSectionProps {
  t: TranslationKey;
}

// Drop the real photos into public/cleaning/ with these names (JPG, ~1600px wide).
const CLEANING_PHOTOS = {
  main: "/cleaning/main.jpg", // technician cleaning from a scissor lift (4:3)
  before: "/cleaning/before.jpg", // same area before cleaning (4:3)
  after: "/cleaning/after.jpg", // same area after cleaning (4:3)
};

const checkIcon = (
  <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
    <path
      fillRule="evenodd"
      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
      clipRule="evenodd"
    />
  </svg>
);

export function CleaningSection({ t }: CleaningSectionProps) {
  const c = t.cleaning;

  return (
    <section className="relative py-20 lg:py-28 bg-white overflow-hidden text-black">
      {/* Background: diagonal yellow accent */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-0 right-0 w-1/3 h-full bg-yellow-400/20"
          style={{ clipPath: "polygon(40% 0%, 100% 0%, 100% 100%, 80% 100%)" }}
          initial={{ x: "100%" }}
          whileInView={{ x: "0%" }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header + main photo */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            className="order-1 px-4"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportConfig}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-black transform rotate-2"></div>
              <PhotoSlot
                src={CLEANING_PHOTOS.main}
                alt={c.imageAlt}
                placeholder={c.photoPlaceholder}
                className="relative"
              />
              <div className="absolute -top-2 -left-2 w-6 h-6 bg-red-600"></div>
            </div>
          </motion.div>

          <motion.div
            className="space-y-6 order-2"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportConfig}
            transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-block bg-red-600 text-white px-6 py-3 font-black text-sm uppercase tracking-widest border-l-4 border-yellow-400">
              {c.badge}
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase leading-none">
              <span className="block">{c.titleLine1}</span>
              <span className="block text-red-600">{c.titleLine2}</span>
            </h2>

            <p className="text-xl md:text-2xl font-black uppercase tracking-wide">{c.tagline}</p>

            <p className="text-lg md:text-xl font-bold">{c.intro}</p>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed">{c.description}</p>
          </motion.div>
        </div>

        {/* Services list + before/after */}
        <div className="mt-20 grid lg:grid-cols-2 gap-8">
          <div className="bg-black text-white border-4 border-red-600 p-8 relative">
            <h3 className="text-xl md:text-2xl font-black uppercase mb-6 text-yellow-400">
              {c.servicesTitle}
            </h3>
            <motion.ul
              className="space-y-4"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
            >
              {c.services.map((item) => (
                <motion.li key={item} variants={staggerItem} className="flex items-start gap-3 font-semibold">
                  <span className="mt-0.5 bg-red-600 text-white p-1">{checkIcon}</span>
                  <span>{item}</span>
                </motion.li>
              ))}
            </motion.ul>
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400"></div>
          </div>

          <div className="grid grid-cols-2 gap-4 content-center">
            <PhotoSlot
              src={CLEANING_PHOTOS.before}
              alt={c.beforeAlt}
              placeholder={c.photoPlaceholder}
              label={c.before}
              labelClassName="bg-black text-white"
            />
            <PhotoSlot
              src={CLEANING_PHOTOS.after}
              alt={c.afterAlt}
              placeholder={c.photoPlaceholder}
              label={c.after}
              labelClassName="bg-red-600 text-white"
            />
          </div>
        </div>

        {/* Why choose Wolfe */}
        <div className="mt-20">
          <h3 className="text-2xl md:text-4xl font-black uppercase text-center mb-10">{c.whyTitle}</h3>
          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            {c.reasons.map((reason) => (
              <motion.div
                key={reason.title}
                variants={staggerItem}
                className="bg-gray-50 border-l-4 border-red-600 p-6 shadow-sm"
              >
                <h4 className="text-lg font-black uppercase mb-2">{reason.title}</h4>
                <p className="text-gray-700 leading-relaxed">{reason.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Facilities */}
        <div className="mt-16 text-center">
          <h3 className="text-xl md:text-2xl font-black uppercase mb-6">{c.facilitiesTitle}</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {c.facilities.map((facility) => (
              <span
                key={facility}
                className="bg-black text-white px-4 py-2 font-bold uppercase tracking-wide text-sm border-l-4 border-yellow-400"
              >
                {facility}
              </span>
            ))}
          </div>
        </div>

        {/* Free estimate CTA */}
        <div className="mt-16 bg-yellow-400 text-black p-8 md:p-12 relative overflow-hidden">
          <div
            className="absolute top-0 right-0 w-1/3 h-full bg-black/10"
            style={{ clipPath: "polygon(50% 0%, 100% 0%, 100% 100%, 0% 100%)" }}
          ></div>
          <div className="relative grid lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-3xl md:text-4xl font-black uppercase">{c.estimateTitle}</h3>
              <p className="text-lg font-bold">{c.estimateDesc}</p>
              <p className="text-base">{c.estimateNote}</p>
              <p className="text-sm font-bold uppercase tracking-wide">
                Wolfe Lift Rentals & Transport LLC · {c.location}
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <motion.a
                href="#contact"
                className="bg-red-600 text-white px-6 py-4 font-black uppercase tracking-widest text-center min-h-[48px] flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {c.requestEstimate}
              </motion.a>
              <motion.a
                href="tel:6264222271"
                className="bg-black text-white px-6 py-4 font-black uppercase tracking-widest text-center min-h-[48px] flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {c.callUs} · {t.nav.phone}
              </motion.a>
            </div>
          </div>
        </div>

        {/* Closing line */}
        <p className="mt-16 text-center text-2xl md:text-4xl font-black uppercase leading-tight">
          {c.closing}
        </p>
      </div>
    </section>
  );
}
