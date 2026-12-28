import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function ContactCTA() {
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState('');
  const MAX_CHARS = 1000;

  const email = 'hola@tu-dominio.com';
  const whatsappNumber = '5491100000000';
  const whatsappMessage = encodeURIComponent(
    'Hola, te contacto desde la web para consultar por un proyecto.'
  );

  return (
    <section
      id="contacto"
      className="mx-auto max-w-6xl px-6 py-20 md:px-12 md:py-28"
    >
      <div className="bg-ink p-8 text-paper md:p-16">
        <div className="max-w-2xl">
          <p className="mb-8 text-xs uppercase tracking-[0.22em] text-paper/60">
            → Enviar un mensaje
          </p>

          <h2 className="font-serif text-3xl leading-[1.15] tracking-[-0.03em] md:text-5xl">
            <span className="block font-light text-paper/80">
              ¿Tenés algún proyecto o pregunta?
            </span>
            <span className="mt-1 block font-semibold text-paper">
              Hablemos de ello.
            </span>
          </h2>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setShowForm((prev) => !prev)}
            className="inline-flex cursor-pointer items-center justify-center rounded-full bg-paper px-7 py-3 text-xs font-medium uppercase tracking-[0.15em] text-ink transition-opacity duration-200 hover:opacity-85"
          >
            {showForm ? 'Cerrar formulario' : 'Contáctanos'}
          </button>

          <a
            href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-paper/30 px-7 py-3 text-xs font-medium uppercase tracking-[0.15em] text-paper transition-colors duration-200 hover:border-paper"
          >
            WhatsApp
          </a>

          <a
            href={`mailto:${email}`}
            className="inline-flex items-center justify-center rounded-full border border-transparent px-4 py-3 text-xs uppercase tracking-[0.15em] text-paper/70 transition-colors duration-200 hover:text-paper"
          >
            {email}
          </a>
        </div>

        <AnimatePresence>
          {showForm && (
            <motion.form
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onSubmit={(e) => {
                e.preventDefault();
                window.location.href = `mailto:${email}`;
              }}
              className="overflow-hidden"
            >
              <div className="mt-12 grid grid-cols-1 gap-8 border-t border-paper/15 pt-12 md:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-medium uppercase tracking-[0.15em] text-paper/70">
                    Nombre
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Tu nombre"
                    className="border-b border-paper/25 bg-transparent py-3 text-sm text-paper outline-none transition-colors placeholder:text-paper/35 focus:border-paper"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-medium uppercase tracking-[0.15em] text-paper/70">
                    Correo electrónico
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="tu@correo.com"
                    className="border-b border-paper/25 bg-transparent py-3 text-sm text-paper outline-none transition-colors placeholder:text-paper/35 focus:border-paper"
                  />
                </div>

                <div className="flex flex-col gap-2 md:col-span-2">
                  <label className="text-xs font-medium uppercase tracking-[0.15em] text-paper/70">
                    Mensaje
                  </label>
                  <textarea
                    rows={3}
                    required
                    maxLength={MAX_CHARS}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={`Cuéntanos sobre tu proyecto... (máximo ${MAX_CHARS} caracteres)`}
                    className="resize-none border-b border-paper/25 bg-transparent py-3 text-sm text-paper outline-none transition-colors placeholder:text-paper/35 focus:border-paper"
                  />
                  <div className="flex justify-end pt-1">
                    <span className="text-xs text-paper/50">
                      {message.length} / {MAX_CHARS} caracteres
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center justify-center rounded-full bg-paper px-8 py-3 text-xs font-medium uppercase tracking-[0.15em] text-ink transition-opacity hover:opacity-85"
                >
                  Enviar mensaje →
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}