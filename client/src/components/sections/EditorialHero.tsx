import { motion } from 'framer-motion';

export function EditorialHero() {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-24 pb-20 md:px-12 md:pt-32 md:pb-28">
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mb-6 text-xs uppercase tracking-[0.2em] text-muted"
      >
        Edición 2026 — Plantilla Base
      </motion.p>

      <div className="grid gap-10 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <div className="overflow-hidden pb-2">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-4xl font-medium leading-[1.15] tracking-[-0.03em] md:text-6xl lg:text-7xl"
            >
              Claridad estructural, tipografía honesta y espacio negativo.
            </motion.h1>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-4 md:pb-2"
        >
          <p className="text-sm leading-relaxed text-muted md:text-base">
            Diseño editorial & desarrollo full stack orientado a sistemas duraderos.
          </p>
        </motion.div>
      </div>
    </section>
  );
}