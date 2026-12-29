import { motion } from 'framer-motion';

interface CaseStudy {
  id: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  deliverables: string[];
  surfaceClass: string;
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'sistema-tipografico',
    title: 'Sistema de Diseño Tipográfico',
    category: 'Dirección de Arte',
    year: '2026',
    summary:
      'Arquitectura modular de componentes, escalas tipográficas fluidas y tokens semánticos orientados a lectura clara en múltiples pantallas.',
    deliverables: ['Design System', 'Tokens CSS', 'Documentación'],
    surfaceClass: 'bg-ink text-paper',
  },
  {
    id: 'ecommerce-minimalista',
    title: 'E-Commerce Minimalista Full Stack',
    category: 'Ingeniería Web',
    year: '2026',
    summary:
      'Catálogo interactivo con Node.js, Express y gestión de estado optimizada. Foco en velocidad de carga y navegación sin fricciones.',
    deliverables: ['Frontend React', 'API REST', 'Optimización UX'],
    surfaceClass: 'bg-ink/5 text-ink border border-ink/10',
  },
  {
    id: 'archivo-interactivo',
    title: 'Archivo & Catálogo Interactivo',
    category: 'UI / UX',
    year: '2025',
    summary:
      'Experiencia de navegación editorial rápida con transiciones suaves, filtrado limpio y jerarquía visual atemporal.',
    deliverables: ['Prototipado', 'Micro-interacciones', 'Frontend'],
    surfaceClass: 'bg-ink/90 text-paper',
  },
];

export function CaseStudySplit() {
  return (
    <section
      id="proyectos"
      className="mx-auto max-w-6xl px-6 py-20 md:px-12 md:py-28"
    >
      <div className="mb-16 border-b border-ink/15 pb-6">
        <p className="text-xs uppercase tracking-[0.25em] text-muted">
          Casos de estudio seleccionados
        </p>
      </div>

      <div className="flex flex-col gap-24 md:gap-32">
        {CASE_STUDIES.map((study, index) => {
          const isReversed = index % 2 !== 0;

          return (
            <motion.article
              key={study.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className={`flex flex-col gap-10 lg:items-center lg:gap-16 ${
                isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'
              }`}
            >
              {/* Bloque visual (listo para reemplazar por imagen o mockup) */}
              <div className="w-full lg:w-1/2">
                <div
                  className={`flex aspect-[4/3] w-full flex-col justify-between p-8 md:p-10 ${study.surfaceClass}`}
                >
                  <span className="text-xs uppercase tracking-[0.2em] opacity-60">
                    {study.category} · {study.year}
                  </span>
                  <span className="font-serif text-2xl font-light tracking-[-0.02em] opacity-85 md:text-3xl">
                    {study.title}
                  </span>
                </div>
              </div>

              {/* Bloque narrativo */}
              <div className="flex w-full flex-col items-start lg:w-1/2">
                <p className="mb-4 text-xs uppercase tracking-[0.22em] text-muted">
                  {study.category} · {study.year}
                </p>

                <h3 className="font-serif text-3xl font-medium leading-[1.15] tracking-[-0.03em] text-ink md:text-4xl">
                  {study.title}
                </h3>

                <p className="mt-5 text-sm leading-relaxed text-muted md:text-base">
                  {study.summary}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {study.deliverables.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-ink/15 px-3.5 py-1 text-[11px] uppercase tracking-[0.12em] text-ink/75"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <a
                  href="#contacto"
                  className="mt-8 inline-flex items-center justify-center rounded-full border border-ink/25 px-6 py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-paper"
                >
                  Consultar proyecto →
                </a>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}