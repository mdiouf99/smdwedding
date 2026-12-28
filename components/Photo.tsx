'use client';

import { motion } from 'framer-motion';

export default function Photo() {
  return (
    <section id="photo" className="relative bg-beige-deep py-24 px-6 md:py-28 overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/flowers/line-bouquet-burgundy.png" alt="" className="flower-corner tr" aria-hidden="true" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/flowers/line-bouquet-burgundy.png" alt="" className="flower-corner bl" aria-hidden="true" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1.4 }}
        className="relative z-[1] text-center"
      >
        <div className="relative inline-block">
          {/* gold double frame */}
          <div
            className="absolute -inset-3 md:-inset-4 border border-gold pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -inset-1.5 md:-inset-2 border border-gold-line pointer-events-none"
            aria-hidden="true"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/couple.jpg"
            alt="Les mains des mariés formant un cœur face à la mer"
            width={810}
            height={1080}
            className="relative block w-[260px] sm:w-[340px] md:w-[420px] h-auto"
          />
        </div>
      </motion.div>
    </section>
  );
}
