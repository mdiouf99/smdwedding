'use client';

import { motion } from 'framer-motion';

export default function Verse() {
  return (
    <section id="verset" className="bg-beige-deep py-24 px-6 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1.4 }}
        className="max-w-2xl mx-auto text-center"
      >
        <svg
          aria-hidden="true"
          className="mx-auto mb-8 block"
          style={{ color: 'var(--gold)', width: '160px', height: '28px' }}
        >
          <use href="#floral-divider" />
        </svg>

        <figure>
          <blockquote
            className="serif-italic text-ink leading-relaxed"
            style={{ fontSize: 'clamp(20px, 2.4vw, 27px)', textWrap: 'balance' }}
          >
            «&nbsp;Et parmi Ses signes, Il a créé de vous, pour vous, des épouses pour que vous
            viviez en tranquillité avec elles et Il a mis entre vous de l’affection et de la
            bonté. Il y a en cela des preuves pour des gens qui réfléchissent.&nbsp;»
          </blockquote>
          <figcaption
            className="font-display text-gold-deep uppercase mt-8"
            style={{ fontSize: '12px', letterSpacing: '0.3em' }}
          >
            Sourate 30, verset 21
          </figcaption>
        </figure>

        <div className="gold-rule" />

        <p
          className="serif-italic text-ink-soft leading-relaxed mx-auto"
          style={{ fontSize: 'clamp(17px, 1.8vw, 20px)', maxWidth: '480px', textWrap: 'balance' }}
        >
          Ô Allah, bénis leur union, répands Tes bénédictions sur eux et réunis-les dans le bien.
        </p>
      </motion.div>
    </section>
  );
}
