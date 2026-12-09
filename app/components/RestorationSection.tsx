import React, { useState } from "react";
import { motion } from "framer-motion";
import type { TranslationKey } from "~/lib/i18n";
import { staggerContainer, staggerItem, viewportConfig } from "~/lib/animations";

interface RestorationSectionProps {
  t: TranslationKey;
}

// Technician spray-painting a scissor lift (1448x1086, 4:3).
const RESTORATION_IMAGE = "/restoration/painting.jpg";

const checkIcon = (
  <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
    <path
      fillRule="evenodd"
      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
      clipRule="evenodd"
    />
  </svg>
);

function RestorationImage({ t }: RestorationSectionProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative">
      <div className="absolute -inset-4 bg-red-600 transform -rotate-2"></div>
      <div className="relative bg-black border-4 border-black aspect-[4/3] overflow-hidden">
        {!failed ? (
          <img
            src={RESTORATION_IMAGE}
            alt={t.restoration.imageAlt}
            className="w-full h-full object-cover object-left"
            loading="lazy"
            onError={() => setFailed(true)}
          />
        ) : (
          <div
            className="w-full h-full flex flex-col items-center justify-center gap-4 text-white/70"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, #111 0 20px, #1a1a1a 20px 40px)",
            }}
          >
            <svg className="w-20 h-20 text-red-600" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18 4V3a1 1 0 00-1-1H5a1 1 0 00-1 1v4a1 1 0 001 1h12a1 1 0 001-1V6h1v4H9v11a1 1 0 001 1h2a1 1 0 001-1v-9h8V4h-3z" />
            </svg>
            <span className="uppercase tracking-widest font-bold text-sm">
              {t.restoration.imagePlaceholder}
            </span>
          </div>
        )}

        {/* "Like new" stamp */}
        <div className="absolute bottom-0 left-0 bg-yellow-400 text-black px-5 py-2 font-black uppercase tracking-widest text-sm">
          {t.restoration.beforeAfter}
        </div>
      </div>
      <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400"></div>
    </div>
  );
}

export function RestorationSection({ t }: RestorationSectionProps) {
  const r = t.restoration;

  return (
    <section className="relative py-20 lg:py-28 bg-black overflow-hidden text-white">
      {/* Background: grid + diagonal red accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        ></div>
        <motion.div
          className="absolute top-0 left-0 w-1/3 h-full bg-red-600"
          style={{ clipPath: "polygon(0% 0%, 60% 0%, 20% 100%, 0% 100%)" }}
          initial={{ x: "-100%" }}
          whileInView={{ x: "0%" }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header + image */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            className="space-y-6 order-2 lg:order-1"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportConfig}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-block bg-yellow-400 text-black px-6 py-3 font-black text-sm uppercase tracking-widest border-l-4 border-red-600">
              {r.badge}
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase leading-none">
              <span className="block">{r.titleLine1}</span>
              <span className="block text-red-600">{r.titleLine2}</span>
            </h2>

            <p className="text-xl md:text-2xl font-black uppercase tracking-wide text-yellow-400">
              {r.tagline}
            </p>

            <p className="text-lg md:text-xl font-bold text-white">{r.intro}</p>
            <p className="text-base md:text-lg text-white/80 leading-relaxed">{r.description}</p>
          </motion.div>

          <motion.div
            className="order-1 lg:order-2 px-4"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportConfig}
            transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
          >
            <RestorationImage t={t} />
          </motion.div>
        </div>

        {/* Includes + brands */}
        <div className="mt-20 grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white text-black border-4 border-red-600 p-8 relative">
            <h3 className="text-xl md:text-2xl font-black uppercase mb-6">{r.includesTitle}</h3>
            <motion.ul
              className="grid sm:grid-cols-2 gap-4"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
            >
              {r.includes.map((item) => (
                <motion.li
                  key={item}
                  variants={staggerItem}
                  className="flex items-start gap-3 font-semibold"
                >
                  <span className="mt-0.5 bg-red-600 text-white p-1">{checkIcon}</span>
                  <span>{item}</span>
                </motion.li>
              ))}
            </motion.ul>
            <div className="absolute -top-2 -left-2 w-6 h-6 bg-black"></div>
          </div>

          <div className="bg-red-600 p-8 flex flex-col justify-between gap-6">
            <h3 className="text-xl md:text-2xl font-black uppercase">{r.brandsTitle}</h3>
            <div className="grid grid-cols-2 gap-3">
              {r.brands.map((brand) => (
                <div
                  key={brand}
                  className="bg-black text-white text-center py-3 font-black uppercase tracking-widest border-l-4 border-yellow-400"
                >
                  {brand}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* About / audience */}
        <div className="mt-16 max-w-4xl mx-auto text-center space-y-4">
          <p className="text-lg md:text-xl text-white/90">{r.aboutUs}</p>
          <p className="text-base md:text-lg text-white/70">{r.perfectFor}</p>
          <p className="text-xl md:text-2xl font-black uppercase text-yellow-400">{r.fleet}</p>
        </div>

        {/* Why buy new + free estimates */}
        <div className="mt-16 grid lg:grid-cols-2 gap-8">
          <div className="border-4 border-white/20 p-8">
            <h3 className="text-2xl md:text-3xl font-black uppercase mb-6">{r.whyNewTitle}</h3>
            <ul className="space-y-4">
              {r.benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-3 text-lg font-bold">
                  <span className="text-red-600">{checkIcon}</span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-yellow-400 text-black p-8 relative overflow-hidden flex flex-col justify-center gap-6">
            <div
              className="absolute top-0 right-0 w-1/3 h-full bg-black/10"
              style={{ clipPath: "polygon(50% 0%, 100% 0%, 100% 100%, 0% 100%)" }}
            ></div>
            <h3 className="relative text-3xl md:text-4xl font-black uppercase">{r.estimateTitle}</h3>
            <p className="relative text-lg font-bold">{r.estimateDesc}</p>
            <div className="relative flex flex-col sm:flex-row gap-4">
              <motion.a
                href="sms:6264222271"
                className="bg-black text-white px-6 py-4 font-black uppercase tracking-widest text-center min-h-[48px] flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {r.textPhotos} · {t.nav.phone}
              </motion.a>
              <motion.a
                href="#contact"
                className="bg-red-600 text-white px-6 py-4 font-black uppercase tracking-widest text-center min-h-[48px] flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {r.requestEstimate}
              </motion.a>
            </div>
          </div>
        </div>

        {/* Closing line */}
        <p className="mt-16 text-center text-2xl md:text-4xl font-black uppercase leading-tight">
          {r.closing}
        </p>
      </div>
    </section>
  );
}
