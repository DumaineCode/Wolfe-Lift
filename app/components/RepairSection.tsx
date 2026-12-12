import React from "react";
import { motion } from "framer-motion";
import type { TranslationKey } from "~/lib/i18n";
import { staggerContainer, staggerItem, viewportConfig } from "~/lib/animations";
import { PhotoSlot } from "./PhotoSlot";

interface RepairSectionProps {
  t: TranslationKey;
}

// Drop the real photos into public/repair/ with these names (JPG, ~1600px wide).
const REPAIR_PHOTOS = {
  main: "/repair/main.jpg", // technician working on a scissor lift (4:3)
  gallery: ["/repair/work-1.jpg", "/repair/work-2.jpg", "/repair/work-3.jpg"], // square
};

const wrenchIcon = (
  <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M14.7 6.3a4 4 0 00-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 005.4-5.4l-2.6 2.6-2.4-.6-.6-2.4 2.6-2.6z"
    />
  </svg>
);

export function RepairSection({ t }: RepairSectionProps) {
  const r = t.repair;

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
          className="absolute top-0 right-0 w-1/3 h-full bg-red-600"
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

            <p className="text-lg md:text-xl font-bold">{r.intro}</p>
            <p className="text-base md:text-lg text-white/80 leading-relaxed">{r.description}</p>
          </motion.div>

          <motion.div
            className="order-1 lg:order-2 px-4"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportConfig}
            transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-yellow-400 transform -rotate-2"></div>
              <PhotoSlot
                src={REPAIR_PHOTOS.main}
                alt={r.imageAlt}
                placeholder={r.photoPlaceholder}
                className="relative"
              />
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-600"></div>
            </div>
          </motion.div>
        </div>

        {/* Services + brands */}
        <div className="mt-20 grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white text-black border-4 border-red-600 p-8 relative">
            <h3 className="text-xl md:text-2xl font-black uppercase mb-6">{r.servicesTitle}</h3>
            <motion.ul
              className="grid sm:grid-cols-2 gap-4"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
            >
              {r.services.map((item) => (
                <motion.li key={item} variants={staggerItem} className="flex items-start gap-3 font-semibold">
                  <span className="mt-0.5 bg-red-600 text-white p-1">{wrenchIcon}</span>
                  <span>{item}</span>
                </motion.li>
              ))}
            </motion.ul>
            <div className="absolute -top-2 -left-2 w-6 h-6 bg-black"></div>
          </div>

          <div className="bg-red-600 p-8 flex flex-col justify-between gap-6">
            <h3 className="text-xl md:text-2xl font-black uppercase">{r.brandsTitle}</h3>
            <div className="grid gap-3">
              {r.brands.map((brand) => (
                <div
                  key={brand}
                  className="bg-black text-white text-center py-3 font-black uppercase tracking-widest border-l-4 border-yellow-400"
                >
                  {brand}
                </div>
              ))}
            </div>
            <p className="font-bold">{r.brandsNote}</p>
          </div>
        </div>

        {/* Photo gallery */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {REPAIR_PHOTOS.gallery.map((src, index) => (
            <PhotoSlot
              key={src}
              src={src}
              alt={`${r.galleryAlt} ${index + 1}`}
              placeholder={r.photoPlaceholder}
              aspect="aspect-square"
            />
          ))}
        </div>

        {/* Mobile/in-shop + why choose */}
        <div className="mt-16 grid lg:grid-cols-2 gap-8">
          <div className="border-4 border-white/20 p-8 space-y-4">
            <h3 className="text-2xl md:text-3xl font-black uppercase">{r.mobileTitle}</h3>
            <p className="text-lg text-white/90">{r.mobileDesc}</p>
            <p className="text-lg font-bold text-yellow-400">{r.pickup}</p>
          </div>
          <div className="border-4 border-white/20 p-8 space-y-4">
            <h3 className="text-2xl md:text-3xl font-black uppercase">{r.whyTitle}</h3>
            <p className="text-lg text-white/90">{r.whyDesc1}</p>
            <p className="text-lg text-white/90">{r.whyDesc2}</p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 bg-yellow-400 text-black p-8 md:p-12 relative overflow-hidden">
          <div
            className="absolute top-0 right-0 w-1/3 h-full bg-black/10"
            style={{ clipPath: "polygon(50% 0%, 100% 0%, 100% 100%, 0% 100%)" }}
          ></div>
          <div className="relative grid lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-3xl md:text-4xl font-black uppercase">{r.ctaTitle}</h3>
              <p className="text-lg font-bold">{r.ctaDesc}</p>
              <p className="text-sm font-bold uppercase tracking-wide">
                Wolfe Lift Rentals & Transport LLC · {r.serviceArea}
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <motion.a
                href="#contact"
                className="bg-red-600 text-white px-6 py-4 font-black uppercase tracking-widest text-center min-h-[48px] flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {r.scheduleService}
              </motion.a>
              <motion.a
                href="tel:6264222271"
                className="bg-black text-white px-6 py-4 font-black uppercase tracking-widest text-center min-h-[48px] flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {r.callUs} · {t.nav.phone}
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
