import { motion } from 'framer-motion';

interface LedgerItem {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  summary: string;
}

const LEDGER_ITEMS: LedgerItem[] = [
  {
    id: 'sistema-tipografico',
    index: '01',
    title: 'Sistema de Diseño Tipográfico',
    category: 'Dirección de Arte',
    year: '2026',
    summary: 'Tokens semánticos, escalas fluidas y librería modular.',
  },
  {
    id: 'ecommerce-minimalista',
    index: '02',
    title: 'E-Commerce Minimalista Full Stack',
    category: 'Ingeniería Web',
    year: '2026',
    summary: 'Catálogo React + Node.js/Express orientado a velocidad.',
  },
  {
    id: 'archivo-interactivo',
    index: '03',
    title: 'Archivo & Catálogo Interactivo',
    category: 'UI / UX',
    year: '2025',
    summary: 'Navegación editorial con micro-interacciones sutiles.',
  },
  {
    id: 'identidad-botanica',
    index: '04',
    title: 'Identidad & Packaging Editorial',
    category: 'Branding',
    year: '2025',
    summary: 'Sistema visual atemporal para línea de productos naturales.',
  },
];

export function EditorialLedger() {
  return (
    <section
      id="proyectos"
      className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-28"
    >
      <div className="mb-8 border-b border-ink/15 pb-5 sm:mb-10 sm:pb-6">
        <p className="text-[11px] uppercase tracking-[0.22em] text-muted sm:text-xs sm:tracking-[0.25em]">
          Índice de proyectos
        </p>
      </div>

      <div className="divide-y divide-ink/15 border-b border-ink/15">
        {LEDGER_ITEMS.map((item, idx) => (
          <motion.a
            key={item.id}
            href="#contacto"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: idx * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group flex flex-col gap-3 py-6 transition-colors duration-200 hover:bg-ink/3 sm:px-4 sm:py-8 md:flex-row md:items-center md:justify-between md:gap-8"
          >
            <div className="flex flex-col gap-1 md:w-1/2">
              <div className="flex items-baseline gap-3">
                <span className="text-[11px] tabular-nums text-muted sm:text-xs">
                  {item.index}
                </span>
                <h3 className="font-serif text-xl font-medium tracking-[-0.02em] text-ink transition-transform duration-300 group-hover:translate-x-1 sm:text-2xl">
                  {item.title}
                </h3>
              </div>
              <p className="pl-7 text-xs leading-relaxed text-muted sm:pl-8 sm:text-sm">
                {item.summary}
              </p>
            </div>

            <div className="flex items-center justify-between gap-4 pl-7 pt-1 sm:pl-8 md:w-auto md:justify-end md:gap-10 md:pl-0 md:pt-0">
              <span className="rounded-full border border-ink/15 px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-ink/75 sm:text-[11px]">
                {item.category}
              </span>
              <span className="text-xs tabular-nums text-muted sm:text-sm">
                {item.year}
              </span>
              <span className="text-sm text-ink transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}