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
      className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-28"
    >
      <div className="mb-12 border-b border-ink/15 pb-5 sm:mb-16 sm:pb-6">
        <p className="text-[11px] uppercase tracking-[0.22em] text-muted sm:text-xs sm:tracking-[0.25em]">
          Casos de estudio seleccionados
        </p>
      </div>

      <div className="flex flex-col gap-16 sm:gap-24 lg:gap-32">
        {CASE_STUDIES.map((study, index) => {
          const isReversed = index % 2 !== 0;

          return (
            <motion.article
              key={study.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className={`flex flex-col gap-7 sm:gap-10 lg:items-center lg:gap-16 ${
                isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'
              }`}
            >
              {/* Bloque visual */}
              <div className="w-full lg:w-1/2">
                <div
                  className={`flex aspect-16/10 w-full flex-col justify-between p-6 sm:p-8 lg:aspect-4/3 lg:p-10 ${study.surfaceClass}`}
                >
                  <span className="text-[10px] uppercase tracking-[0.2em] opacity-60 sm:text-xs">
                    {study.category} · {study.year}
                  </span>
                  <span className="font-serif text-xl font-light leading-tight tracking-[-0.02em] opacity-90 sm:text-2xl lg:text-3xl">
                    {study.title}
                  </span>
                </div>
              </div>

              {/* Bloque narrativo */}
              <div className="flex w-full flex-col items-start lg:w-1/2">
                <p className="mb-3 text-[11px] uppercase tracking-[0.2em] text-muted sm:mb-4 sm:text-xs sm:tracking-[0.22em]">
                  {study.category} · {study.year}
                </p>

                <h3 className="font-serif text-2xl font-medium leading-[1.15] tracking-[-0.03em] text-ink sm:text-3xl lg:text-4xl">
                  {study.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-muted sm:mt-5 sm:text-base">
                  {study.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2 sm:mt-6">
                  {study.deliverables.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-ink/15 px-3 py-1 text-[10px] uppercase tracking-[0.12em] text-ink/75 sm:px-3.5 sm:text-[11px]"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <a
                  href="#contacto"
                  className="mt-7 inline-flex w-full items-center justify-center rounded-full border border-ink/25 px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-paper sm:mt-8 sm:w-auto sm:py-2.5"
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