import { motion } from 'framer-motion';

interface BentoItem {
  id: string;
  number: string;
  title: string;
  category: string;
  year: string;
  description: string;
  featured?: boolean;
}

const BENTO_ITEMS: BentoItem[] = [
  {
    id: '01',
    number: '001',
    title: 'Sistema de Diseño Tipográfico',
    category: 'Dirección de Arte',
    year: '2026',
    description:
      'Arquitectura modular de componentes, escalas tipográficas fluidas y tokens semánticos orientados a lectura clara.',
    featured: true,
  },
  {
    id: '02',
    number: '002',
    title: 'E-Commerce Minimalista Full Stack',
    category: 'Ingeniería Web',
    year: '2026',
    description: 'Catálogo interactivo con Node.js, Express y estado optimizado.',
  },
  {
    id: '03',
    number: '003',
    title: 'Archivo & Catálogo Interactivo',
    category: 'UI / UX',
    year: '2025',
    description: 'Navegación editorial rápida con micro-interacciones suaves.',
  },
];

export function BentoGrid() {
  return (
    <section
      id="archivo"
      className="mx-auto max-w-6xl px-6 py-20 md:px-12 md:py-24"
    >
      <div className="mb-8 flex items-end justify-between border-b border-ink pb-4">
        <span className="text-xs uppercase tracking-[0.2em] text-muted">
          Selección de Archivo — Grilla Bento
        </span>
        <span className="text-xs text-muted">
          {BENTO_ITEMS.length} proyectos
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:grid-rows-2">
        {BENTO_ITEMS.map((item, index) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.6,
              delay: index * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`group flex flex-col justify-between border border-ink/15 bg-paper p-6 transition-colors duration-300 hover:border-ink md:p-8 ${
                item.featured
                ? 'min-h-75 md:col-span-2 md:row-span-2 md:min-h-105'
                : 'min-h-50'
      }`}
          >
            <div className="flex items-start justify-between text-xs text-muted">
              <span className="font-mono">{item.number}</span>
              <span className="uppercase tracking-[0.15em]">
                {item.category} · {item.year}
              </span>
            </div>

            <div className="mt-10">
              <h3
                className={`font-serif font-medium tracking-[-0.02em] text-ink transition-transform duration-300 group-hover:translate-x-1 ${
                  item.featured
                    ? 'text-3xl leading-[1.15] md:text-4xl'
                    : 'text-xl leading-[1.2] md:text-2xl'
                }`}
              >
                {item.title}
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}