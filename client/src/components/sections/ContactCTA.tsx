import { motion } from 'framer-motion';

export function ContactCTA() {
  const email = 'hola@tu-dominio.com';
  const whatsappNumber = '5491100000000'; // Reemplazar por tu número con código de país
  const whatsappMessage = encodeURIComponent(
    'Hola, te contacto desde la web para consultar por un proyecto.'
  );

  return (
    <section
      id="contacto"
      className="mx-auto max-w-6xl px-6 py-20 md:px-12 md:py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="border border-ink/15 p-8 md:flex md:items-end md:justify-between md:p-14"
      >
        <div className="max-w-xl">
          <p className="mb-4 text-xs uppercase tracking-[0.2em] text-muted">
            Contacto Directo
          </p>
          <h2 className="font-serif text-3xl font-medium leading-[1.15] tracking-[-0.03em] text-ink md:text-5xl">
            ¿Tenés un proyecto en mente? Hablemos.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">
            Disponible para desarrollos web a medida, identidades digitales y
            colaboraciones remotas.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row md:mt-0">
          <a
            href={`mailto:${email}`}
            className="inline-flex items-center justify-center bg-ink px-6 py-3 text-xs uppercase tracking-[0.15em] text-paper transition-opacity duration-200 hover:opacity-85"
          >
            Enviar email
          </a>
          <a
            href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center border border-ink px-6 py-3 text-xs uppercase tracking-[0.15em] text-ink transition-colors duration-200 hover:bg-ink hover:text-paper"
          >
            WhatsApp
          </a>
        </div>
      </motion.div>
    </section>
  );
}