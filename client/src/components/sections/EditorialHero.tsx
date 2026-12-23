import { motion } from 'framer-motion';
import { siteConfig } from '../../config/site';

export function EditorialHero() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 md:px-12 md:py-36">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="md:col-span-8"
        >
          <p className="mb-6 text-xs uppercase tracking-[0.2em] text-muted">
            Edición 2026 — Plantilla Base
          </p>
          <h1 className="font-serif text-4xl leading-[1.1] tracking-tight md:text-6xl">
            Claridad estructural, tipografía honesta y espacio negativo.
          </h1>
        </motion.div>

        <div className="flex flex-col justify-end md:col-span-4">
          <p className="text-sm leading-relaxed text-muted">{siteConfig.tagline}</p>
        </div>
      </div>
    </section>
  );
}